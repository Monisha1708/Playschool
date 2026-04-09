const express = require('express');
const router = express.Router();
const Curriculum = require('../models/Curriculum');
const { authenticate, authorize } = require('../middleware/auth');

// GET /api/curriculum - Public route to get curriculum data
router.get('/', async (req, res) => {
  try {
    const curriculum = await Curriculum.getCurriculum();
    res.json(curriculum);
  } catch (error) {
    console.error('Error fetching curriculum:', error);
    res.status(500).json({ message: 'Failed to fetch curriculum' });
  }
});

// PUT /api/curriculum - Admin route to update curriculum
router.put('/', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { overview, programs } = req.body;
    
    const curriculum = await Curriculum.getCurriculum();
    
    if (overview !== undefined) curriculum.overview = overview;
    if (programs !== undefined) curriculum.programs = programs;
    
    curriculum.lastUpdatedBy = req.user.id;
    
    await curriculum.save();
    await curriculum.populate('lastUpdatedBy', 'name email');
    
    res.json(curriculum);
  } catch (error) {
    console.error('Error updating curriculum:', error);
    res.status(500).json({ message: 'Failed to update curriculum' });
  }
});

// POST /api/curriculum/programs - Admin route to add a new program
router.post('/programs', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { title, age, shortDescription, features, image } = req.body;
    
    if (!title || !age || !shortDescription) {
      return res.status(400).json({ message: 'Title, age, and short description are required' });
    }
    
    const curriculum = await Curriculum.getCurriculum();
    
    const newProgram = {
      title: title.trim(),
      age: age.trim(),
      shortDescription: shortDescription.trim(),
      features: Array.isArray(features) ? features : [],
      image: image || ''
    };
    
    curriculum.programs.push(newProgram);
    curriculum.lastUpdatedBy = req.user.id;
    
    await curriculum.save();
    await curriculum.populate('lastUpdatedBy', 'name email');
    
    res.status(201).json(curriculum);
  } catch (error) {
    console.error('Error adding program:', error);
    res.status(500).json({ message: 'Failed to add program' });
  }
});

// PUT /api/curriculum/programs/:index - Admin route to update a program
router.put('/programs/:index', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { index } = req.params;
    const { title, age, shortDescription, features, image } = req.body;
    
    const curriculum = await Curriculum.getCurriculum();
    const programIndex = parseInt(index);
    
    if (programIndex < 0 || programIndex >= curriculum.programs.length) {
      return res.status(404).json({ message: 'Program not found' });
    }
    
    const program = curriculum.programs[programIndex];
    
    if (title !== undefined) program.title = title.trim();
    if (age !== undefined) program.age = age.trim();
    if (shortDescription !== undefined) program.shortDescription = shortDescription.trim();
    if (features !== undefined) program.features = Array.isArray(features) ? features : [];
    if (image !== undefined) program.image = image;
    
    curriculum.lastUpdatedBy = req.user.id;
    
    await curriculum.save();
    await curriculum.populate('lastUpdatedBy', 'name email');
    
    res.json(curriculum);
  } catch (error) {
    console.error('Error updating program:', error);
    res.status(500).json({ message: 'Failed to update program' });
  }
});

// DELETE /api/curriculum/programs/:index - Admin route to delete a program
router.delete('/programs/:index', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { index } = req.params;
    
    const curriculum = await Curriculum.getCurriculum();
    const programIndex = parseInt(index);
    
    if (programIndex < 0 || programIndex >= curriculum.programs.length) {
      return res.status(404).json({ message: 'Program not found' });
    }
    
    curriculum.programs.splice(programIndex, 1);
    curriculum.lastUpdatedBy = req.user.id;
    
    await curriculum.save();
    await curriculum.populate('lastUpdatedBy', 'name email');
    
    res.json(curriculum);
  } catch (error) {
    console.error('Error deleting program:', error);
    res.status(500).json({ message: 'Failed to delete program' });
  }
});

module.exports = router;
