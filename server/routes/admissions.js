const express = require('express');
const router = express.Router();
const Admission = require('../models/Admission');
const { authenticate, authorize } = require('../middleware/auth');

// POST /api/admissions - Create new admission (public)
router.post('/', async (req, res) => {
  try {
    const { studentName, parentName, email, contact, category, paidVia, paidAt } = req.body;

    // Validation
    if (!studentName || !parentName || !email || !contact || !category || !paidVia) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email address' });
    }

    // Phone validation
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(contact)) {
      return res.status(400).json({ message: 'Invalid phone number' });
    }

    const admission = new Admission({
      studentName: studentName,
      parentName: parentName,
      email: email,
      contact: contact,
      category: category,
      paidVia: paidVia,
      paidAt: paidAt || new Date()
    });

    await admission.save();

    res.status(201).json({
      success: true,
      message: 'Admission submitted successfully',
      data: admission
    });
  } catch (error) {
    console.error('Error creating admission:', error);
    res.status(500).json({ message: 'Failed to submit admission' });
  }
});

// GET /api/admissions - Admin route to get all admissions
router.get('/', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const query = status ? { status } : {};
    
    const admissions = await Admission.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Admission.countDocuments(query);
    
    res.json({
      admissions,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Error fetching admissions:', error);
    res.status(500).json({ message: 'Failed to fetch admissions' });
  }
});

// GET /api/admissions/stats - Get admission statistics
router.get('/stats', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const total = await Admission.countDocuments();
    const pending = await Admission.countDocuments({ status: 'pending' });
    const confirmed = await Admission.countDocuments({ status: 'confirmed' });
    const enrolled = await Admission.countDocuments({ status: 'enrolled' });
    
    res.json({
      total,
      pending,
      confirmed,
      enrolled
    });
  } catch (error) {
    console.error('Error fetching admission stats:', error);
    res.status(500).json({ message: 'Failed to fetch admission stats' });
  }
});

// PUT /api/admissions/:id - Update admission status
router.put('/:id', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { status } = req.body;
    
    const admission = await Admission.findById(req.params.id);
    if (!admission) {
      return res.status(404).json({ message: 'Admission not found' });
    }

    if (status) admission.status = status;

    await admission.save();

    res.json({
      success: true,
      message: 'Admission updated successfully',
      data: admission
    });
  } catch (error) {
    console.error('Error updating admission:', error);
    res.status(500).json({ message: 'Failed to update admission' });
  }
});

// DELETE /api/admissions/:id - Delete admission
router.delete('/:id', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const admission = await Admission.findById(req.params.id);
    if (!admission) {
      return res.status(404).json({ message: 'Admission not found' });
    }

    await Admission.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Admission deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting admission:', error);
    res.status(500).json({ message: 'Failed to delete admission' });
  }
});

module.exports = router;
