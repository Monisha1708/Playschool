const express = require('express');
const router = express.Router();
const ParentCorner = require('../models/ParentCorner');
const { authenticate, authorize } = require('../middleware/auth');

// GET /api/parent-corner - Public route to get parent corner data
router.get('/', async (req, res) => {
  try {
    const parentCorner = await ParentCorner.getParentCorner();
    res.json(parentCorner);
  } catch (error) {
    console.error('Error fetching parent corner:', error);
    res.status(500).json({ message: 'Failed to fetch parent corner' });
  }
});

// PUT /api/parent-corner - Admin route to update parent corner
router.put('/', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { sections, importantInfo } = req.body;
    
    const parentCorner = await ParentCorner.getParentCorner();
    
    if (sections !== undefined) parentCorner.sections = sections;
    if (importantInfo !== undefined) parentCorner.importantInfo = importantInfo;
    
    parentCorner.lastUpdatedBy = req.user.id;
    
    await parentCorner.save();
    await parentCorner.populate('lastUpdatedBy', 'name email');
    
    res.json(parentCorner);
  } catch (error) {
    console.error('Error updating parent corner:', error);
    res.status(500).json({ message: 'Failed to update parent corner' });
  }
});

// POST /api/parent-corner/sections - Admin route to add a new section
router.post('/sections', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { title, content, order } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }
    
    const parentCorner = await ParentCorner.getParentCorner();
    
    const newSection = {
      title: title.trim(),
      content: content.trim(),
      order: parseInt(order) || parentCorner.sections.length + 1
    };
    
    parentCorner.sections.push(newSection);
    parentCorner.lastUpdatedBy = req.user.id;
    
    await parentCorner.save();
    await parentCorner.populate('lastUpdatedBy', 'name email');
    
    res.status(201).json(parentCorner);
  } catch (error) {
    console.error('Error adding section:', error);
    res.status(500).json({ message: 'Failed to add section' });
  }
});

// PUT /api/parent-corner/sections/:index - Admin route to update a section
router.put('/sections/:index', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { index } = req.params;
    const { title, content, order } = req.body;
    
    const parentCorner = await ParentCorner.getParentCorner();
    const sectionIndex = parseInt(index);
    
    if (sectionIndex < 0 || sectionIndex >= parentCorner.sections.length) {
      return res.status(404).json({ message: 'Section not found' });
    }
    
    const section = parentCorner.sections[sectionIndex];
    
    if (title !== undefined) section.title = title.trim();
    if (content !== undefined) section.content = content.trim();
    if (order !== undefined) section.order = parseInt(order);
    
    parentCorner.lastUpdatedBy = req.user.id;
    
    await parentCorner.save();
    await parentCorner.populate('lastUpdatedBy', 'name email');
    
    res.json(parentCorner);
  } catch (error) {
    console.error('Error updating section:', error);
    res.status(500).json({ message: 'Failed to update section' });
  }
});

// DELETE /api/parent-corner/sections/:index - Admin route to delete a section
router.delete('/sections/:index', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { index } = req.params;
    
    const parentCorner = await ParentCorner.getParentCorner();
    const sectionIndex = parseInt(index);
    
    if (sectionIndex < 0 || sectionIndex >= parentCorner.sections.length) {
      return res.status(404).json({ message: 'Section not found' });
    }
    
    parentCorner.sections.splice(sectionIndex, 1);
    parentCorner.lastUpdatedBy = req.user.id;
    
    await parentCorner.save();
    await parentCorner.populate('lastUpdatedBy', 'name email');
    
    res.json(parentCorner);
  } catch (error) {
    console.error('Error deleting section:', error);
    res.status(500).json({ message: 'Failed to delete section' });
  }
});

module.exports = router;
