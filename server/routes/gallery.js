const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Gallery = require('../models/Gallery');
const { authenticate, authorize } = require('../middleware/auth');

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '..', 'uploads', 'gallery');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'gallery-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  // Accept images only
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed'), false);
  }
};

const upload = multer({ 
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
});

// GET /api/gallery - Public route to get all active gallery images
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const filter = { isActive: true };
    
    if (category) {
      filter.category = category;
    }
    
    const images = await Gallery.find(filter)
      .sort({ sortOrder: 1, createdAt: -1 })
      .select('title image category createdAt');
    
    res.json(images);
  } catch (error) {
    console.error('Error fetching gallery images:', error);
    res.status(500).json({ message: 'Failed to fetch gallery images' });
  }
});

// GET /api/gallery/admin - Admin route to get all images (including inactive)
router.get('/admin', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { category } = req.query;
    const filter = {};
    
    if (category) {
      filter.category = category;
    }
    
    const images = await Gallery.find(filter)
      .sort({ sortOrder: 1, createdAt: -1 })
      .populate('uploadedBy', 'name email');
    
    res.json(images);
  } catch (error) {
    console.error('Error fetching admin gallery images:', error);
    res.status(500).json({ message: 'Failed to fetch gallery images' });
  }
});

// GET /api/gallery/categories - Get unique categories
router.get('/categories', async (req, res) => {
  try {
    const categories = await Gallery.distinct('category', { isActive: true });
    res.json(categories);
  } catch (error) {
    console.error('Error fetching gallery categories:', error);
    res.status(500).json({ message: 'Failed to fetch categories' });
  }
});

// POST /api/gallery - Admin route to upload new gallery image
router.post('/', authenticate, authorize('admin', 'staff'), upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image file uploaded' });
    }

    const { title, category, sortOrder } = req.body;

    if (!title || !category) {
      // Clean up uploaded file if validation fails
      fs.unlinkSync(req.file.path);
      return res.status(400).json({ message: 'Title and category are required' });
    }

    // Get the highest sort order if not provided
    let order = sortOrder;
    if (!order) {
      const maxSort = await Gallery.findOne().sort('-sortOrder');
      order = maxSort ? maxSort.sortOrder + 1 : 1;
    }

    const galleryImage = new Gallery({
      title: title.trim(),
      image: `/uploads/gallery/${req.file.filename}`,
      category: category.trim(),
      sortOrder: parseInt(order),
      uploadedBy: req.user.id
    });

    await galleryImage.save();
    await galleryImage.populate('uploadedBy', 'name email');

    res.status(201).json(galleryImage);
  } catch (error) {
    console.error('Error uploading gallery image:', error);
    
    // Clean up uploaded file if save fails
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    
    res.status(500).json({ message: 'Failed to upload gallery image' });
  }
});

// PUT /api/gallery/:id - Admin route to update gallery image
router.put('/:id', authenticate, authorize('admin', 'staff'), upload.single('image'), async (req, res) => {
  try {
    const { id } = req.params;
    const { title, category, sortOrder, isActive } = req.body;

    const galleryImage = await Gallery.findById(id);
    if (!galleryImage) {
      return res.status(404).json({ message: 'Gallery image not found' });
    }

    // Handle new image upload
    if (req.file) {
      // Delete old image file
      const oldImagePath = path.join(__dirname, '..', galleryImage.image);
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
      
      galleryImage.image = `/uploads/gallery/${req.file.filename}`;
    }

    // Update other fields
    if (title !== undefined) galleryImage.title = title.trim();
    if (category !== undefined) galleryImage.category = category.trim();
    if (sortOrder !== undefined) galleryImage.sortOrder = parseInt(sortOrder);
    if (isActive !== undefined) galleryImage.isActive = isActive === 'true' || isActive === true;

    await galleryImage.save();
    await galleryImage.populate('uploadedBy', 'name email');

    res.json(galleryImage);
  } catch (error) {
    console.error('Error updating gallery image:', error);
    
    // Clean up uploaded file if update fails
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    
    res.status(500).json({ message: 'Failed to update gallery image' });
  }
});

// DELETE /api/gallery/:id - Admin route to delete gallery image
router.delete('/:id', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { id } = req.params;

    const galleryImage = await Gallery.findById(id);
    if (!galleryImage) {
      return res.status(404).json({ message: 'Gallery image not found' });
    }

    // Delete image file
    const imagePath = path.join(__dirname, '..', galleryImage.image);
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }

    await Gallery.findByIdAndDelete(id);

    res.json({ message: 'Gallery image deleted successfully' });
  } catch (error) {
    console.error('Error deleting gallery image:', error);
    res.status(500).json({ message: 'Failed to delete gallery image' });
  }
});

// PUT /api/gallery/:id/toggle - Admin route to toggle active status
router.put('/:id/toggle', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { id } = req.params;

    const galleryImage = await Gallery.findById(id);
    if (!galleryImage) {
      return res.status(404).json({ message: 'Gallery image not found' });
    }

    galleryImage.isActive = !galleryImage.isActive;
    await galleryImage.save();
    await galleryImage.populate('uploadedBy', 'name email');

    res.json(galleryImage);
  } catch (error) {
    console.error('Error toggling gallery image status:', error);
    res.status(500).json({ message: 'Failed to toggle gallery image status' });
  }
});

// PUT /api/gallery/reorder - Admin route to reorder images
router.put('/reorder', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { imageOrders } = req.body; // Array of { id, sortOrder }

    if (!Array.isArray(imageOrders)) {
      return res.status(400).json({ message: 'Invalid reorder data' });
    }

    const bulkOps = imageOrders.map(({ id, sortOrder }) => ({
      updateOne: {
        filter: { _id: id },
        update: { sortOrder: parseInt(sortOrder) }
      }
    }));

    await Gallery.bulkWrite(bulkOps);

    res.json({ message: 'Gallery images reordered successfully' });
  } catch (error) {
    console.error('Error reordering gallery images:', error);
    res.status(500).json({ message: 'Failed to reorder gallery images' });
  }
});

module.exports = router;
