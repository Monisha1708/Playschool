const express = require('express');
const router = express.Router();
const SchoolContact = require('../models/SchoolContact');
const { authenticate, authorize } = require('../middleware/auth');

// GET /api/school-contact - Public route to get school contact information
router.get('/', async (req, res) => {
  try {
    const contactInfo = await SchoolContact.getContactInfo();
    res.json(contactInfo);
  } catch (error) {
    console.error('Error fetching school contact info:', error);
    res.status(500).json({ message: 'Failed to fetch contact information' });
  }
});

// PUT /api/school-contact - Admin route to update school contact information
router.put('/', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { email, phone1, phone2, address, city, state, pincode, mapUrl, workingHours } = req.body;
    
    const contactInfo = await SchoolContact.getContactInfo();
    
    if (email !== undefined) contactInfo.email = email.trim();
    if (phone1 !== undefined) contactInfo.phone1 = phone1.trim();
    if (phone2 !== undefined) contactInfo.phone2 = phone2.trim();
    if (address !== undefined) contactInfo.address = address.trim();
    if (city !== undefined) contactInfo.city = city.trim();
    if (state !== undefined) contactInfo.state = state.trim();
    if (pincode !== undefined) contactInfo.pincode = pincode.trim();
    if (mapUrl !== undefined) contactInfo.mapUrl = mapUrl.trim();
    if (workingHours !== undefined) contactInfo.workingHours = workingHours.trim();
    
    contactInfo.lastUpdatedBy = req.user.id;
    
    await contactInfo.save();
    await contactInfo.populate('lastUpdatedBy', 'name email');
    
    res.json(contactInfo);
  } catch (error) {
    console.error('Error updating school contact info:', error);
    res.status(500).json({ message: 'Failed to update contact information' });
  }
});

module.exports = router;
