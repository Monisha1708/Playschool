const express = require('express');
const router = express.Router();
const Faculty = require('../models/Faculty');
const multer = require('multer');
const path = require('path');
const { authenticate, authorize } = require('../middleware/auth');

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/faculty/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// GET all faculties
router.get('/', async (req, res) => {
    try {
        const faculties = await Faculty.find({ isActive: true }).sort({ createdAt: -1 });
        res.json(faculties);
    } catch (error) {
        console.error('Error fetching faculties:', error);
        res.status(500).json({ message: 'Error fetching faculties' });
    }
});

// GET single faculty by ID
router.get('/:id', async (req, res) => {
    try {
        const faculty = await Faculty.findById(req.params.id);
        if (!faculty) {
            return res.status(404).json({ message: 'Faculty not found' });
        }
        res.json(faculty);
    } catch (error) {
        console.error('Error fetching faculty:', error);
        res.status(500).json({ message: 'Error fetching faculty' });
    }
});

// POST create new faculty
router.post('/', authenticate, authorize('admin', 'staff'), upload.single('image'), async (req, res) => {
    try {
        const facultyData = { ...req.body };
        if (req.file) {
            facultyData.image = `/uploads/faculty/${req.file.filename}`;
        }

        const faculty = new Faculty(facultyData);
        const savedFaculty = await faculty.save();
        res.status(201).json(savedFaculty);
    } catch (error) {
        console.error('Error creating faculty:', error);
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Email already exists' });
        }
        res.status(500).json({ message: 'Error creating faculty' });
    }
});

// PUT update faculty
router.put('/:id', authenticate, authorize('admin', 'staff'), upload.single('image'), async (req, res) => {
    try {
        const facultyData = { ...req.body };
        if (req.file) {
            facultyData.image = `/uploads/faculty/${req.file.filename}`;
        }

        const faculty = await Faculty.findByIdAndUpdate(
            req.params.id,
            facultyData,
            { new: true, runValidators: true }
        );

        if (!faculty) {
            return res.status(404).json({ message: 'Faculty not found' });
        }

        res.json(faculty);
    } catch (error) {
        console.error('Error updating faculty:', error);
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Email already exists' });
        }
        res.status(500).json({ message: 'Error updating faculty' });
    }
});

// DELETE faculty (soft delete)
router.delete('/:id', authenticate, authorize('admin'), async (req, res) => {
    try {
        const faculty = await Faculty.findByIdAndUpdate(
            req.params.id,
            { isActive: false },
            { new: true }
        );

        if (!faculty) {
            return res.status(404).json({ message: 'Faculty not found' });
        }

        res.json({ message: 'Faculty deleted successfully' });
    } catch (error) {
        console.error('Error deleting faculty:', error);
        res.status(500).json({ message: 'Error deleting faculty' });
    }
});

module.exports = router;
