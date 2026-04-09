const express = require('express');
const router = express.Router();
const AdmissionFees = require('../models/AdmissionFees');
const { authenticate, authorize } = require('../middleware/auth');

// GET /api/admission-fees - Public route to get admission fees
router.get('/', async (req, res) => {
  try {
    const fees = await AdmissionFees.getFees();
    res.json(fees);
  } catch (error) {
    console.error('Error fetching admission fees:', error);
    res.status(500).json({ message: 'Failed to fetch admission fees' });
  }
});

// PUT /api/admission-fees - Admin route to update admission fees
router.put('/', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { play, nursery, jrkg, srkg, daycare } = req.body;
    
    const fees = await AdmissionFees.getFees();
    
    if (play !== undefined) fees.play = parseFloat(play);
    if (nursery !== undefined) fees.nursery = parseFloat(nursery);
    if (jrkg !== undefined) fees.jrkg = parseFloat(jrkg);
    if (srkg !== undefined) fees.srkg = parseFloat(srkg);
    if (daycare !== undefined) fees.daycare = parseFloat(daycare);
    
    fees.lastUpdatedBy = req.user.id;
    
    await fees.save();
    await fees.populate('lastUpdatedBy', 'name email');
    
    res.json(fees);
  } catch (error) {
    console.error('Error updating admission fees:', error);
    res.status(500).json({ message: 'Failed to update admission fees' });
  }
});

module.exports = router;
