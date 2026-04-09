const express = require('express');
const router = express.Router();
const Parent = require('../models/Parent');
const { authenticate, authorize } = require('../middleware/auth');

// POST /api/parents - Public route for parent submissions
router.post('/', async (req, res) => {
  try {
    const { parentName, childName, childAge, email, phone, address, message } = req.body;

    // Validation
    if (!parentName || !childName || !childAge || !email || !phone || !address || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email address' });
    }

    const parentSubmission = new Parent({
      parentName,
      childName,
      childAge,
      email,
      phone,
      address,
      message
    });

    await parentSubmission.save();
    res.status(201).json({ 
      message: 'Parent submission received successfully',
      submission: parentSubmission
    });
  } catch (error) {
    console.error('Error saving parent submission:', error);
    res.status(500).json({ message: 'Failed to save submission' });
  }
});

// GET /api/parents - Admin route to get all parent submissions
router.get('/', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const query = status ? { status } : {};
    
    const submissions = await Parent.find(query)
      .sort({ submissionDate: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Parent.countDocuments(query);
    
    res.json({
      submissions,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Error fetching parent submissions:', error);
    res.status(500).json({ message: 'Failed to fetch submissions' });
  }
});

// PUT /api/parents/:id - Admin route to update submission status
router.put('/:id', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { status, notes } = req.body;
    
    const submission = await Parent.findByIdAndUpdate(
      req.params.id,
      { status, notes },
      { new: true, runValidators: true }
    );
    
    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }
    
    res.json(submission);
  } catch (error) {
    console.error('Error updating submission:', error);
    res.status(500).json({ message: 'Failed to update submission' });
  }
});

// DELETE /api/parents/:id - Admin route to delete submission
router.delete('/:id', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const submission = await Parent.findByIdAndDelete(req.params.id);
    
    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }
    
    res.json({ message: 'Submission deleted successfully' });
  } catch (error) {
    console.error('Error deleting submission:', error);
    res.status(500).json({ message: 'Failed to delete submission' });
  }
});

module.exports = router;
