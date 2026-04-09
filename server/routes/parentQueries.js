const express = require('express');
const router = express.Router();
const ContactInfo = require('../models/ContactInfo');
const { authenticate } = require('../middleware/auth');

// POST - Create new contact info (public)
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    // Validate required fields
    if (!name || !email || !phone || !subject || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'All fields are required' 
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Valid email is required' 
      });
    }

    // Validate phone format (exactly 10 digits)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Phone number must be exactly 10 digits' 
      });
    }

    const contactInfo = new ContactInfo({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      subject: subject.trim(),
      message: message.trim(),
      queryType: 'General' // Default value
    });

    await contactInfo.save();

    res.status(201).json({
      success: true,
      message: 'Contact form submitted successfully',
      data: contactInfo
    });
  } catch (error) {
    console.error('Error creating contact info:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// GET - All contact infos (admin only)
router.get('/', authenticate, async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    // Build filter
    const filter = { isActive: true };
    if (status) {
      filter.status = status;
    }

    const contactInfos = await ContactInfo.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await ContactInfo.countDocuments(filter);

    res.json({
      success: true,
      data: contactInfos,
      pagination: {
        current: parseInt(page),
        total: Math.ceil(total / limit),
        count: contactInfos.length,
        overallTotal: total
      }
    });
  } catch (error) {
    console.error('Error fetching contact infos:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// PUT - Update contact info status and notes (admin only)
router.put('/:id', authenticate, async (req, res) => {
  try {
    const { status, notes } = req.body;
    
    const contactInfo = await ContactInfo.findById(req.params.id);
    if (!contactInfo) {
      return res.status(404).json({
        success: false,
        message: 'Contact info not found'
      });
    }

    if (status) contactInfo.status = status;
    if (notes) contactInfo.response = notes; // Use response field instead of notes

    await contactInfo.save();

    res.json({
      success: true,
      message: 'Contact info updated successfully',
      data: contactInfo
    });
  } catch (error) {
    console.error('Error updating contact info:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// DELETE - Delete contact info (admin only)
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const contactInfo = await ContactInfo.findById(req.params.id);
    if (!contactInfo) {
      return res.status(404).json({
        success: false,
        message: 'Contact info not found'
      });
    }

    // Soft delete by setting isActive to false
    contactInfo.isActive = false;
    await contactInfo.save();

    res.json({
      success: true,
      message: 'Contact info deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting contact info:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
