const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const multer = require('multer');
const path = require('path');
const { authenticate, authorize } = require('../middleware/auth');

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/students/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// GET all students
router.get('/', authenticate, async (req, res) => {
    try {
        const { class: studentClass, isNewcomer } = req.query;
        let filter = { isActive: true };

        if (studentClass) {
            filter.class = studentClass;
        }

        if (isNewcomer !== undefined) {
            filter.isNewcomer = isNewcomer === 'true';
        }

        const students = await Student.find(filter).sort({ createdAt: -1 });
        res.json(students);
    } catch (error) {
        console.error('Error fetching students:', error);
        res.status(500).json({ message: 'Error fetching students' });
    }
});

// GET single student by ID
router.get('/:id', authenticate, async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.json(student);
    } catch (error) {
        console.error('Error fetching student:', error);
        res.status(500).json({ message: 'Error fetching student' });
    }
});

// POST create new student
router.post('/', authenticate, authorize('admin', 'staff'), upload.single('image'), async (req, res) => {
    try {
        const studentData = { ...req.body };
        
        // Handle date conversion
        if (studentData.dateOfBirth) {
            studentData.dateOfBirth = new Date(studentData.dateOfBirth);
        }

        // Calculate due amount
        if (studentData.fees) {
            const fees = JSON.parse(studentData.fees);
            studentData.fees = fees;
            studentData.fees.dueAmount = fees.admissionFee + fees.monthlyFee - (fees.paidAmount || 0);
        }

        if (req.file) {
            studentData.image = `/uploads/students/${req.file.filename}`;
        }

        const student = new Student(studentData);
        const savedStudent = await student.save();
        res.status(201).json(savedStudent);
    } catch (error) {
        console.error('Error creating student:', error);
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Email or Roll Number already exists' });
        }
        res.status(500).json({ message: 'Error creating student' });
    }
});

// PUT update student
router.put('/:id', authenticate, authorize('admin', 'staff'), upload.single('image'), async (req, res) => {
    try {
        const studentData = { ...req.body };
        
        // Handle date conversion
        if (studentData.dateOfBirth) {
            studentData.dateOfBirth = new Date(studentData.dateOfBirth);
        }

        // Handle fees calculation
        if (studentData.fees) {
            const fees = typeof studentData.fees === 'string' ? JSON.parse(studentData.fees) : studentData.fees;
            studentData.fees = fees;
            studentData.fees.dueAmount = fees.admissionFee + fees.monthlyFee - (fees.paidAmount || 0);
        }

        if (req.file) {
            studentData.image = `/uploads/students/${req.file.filename}`;
        }

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            studentData,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json(student);
    } catch (error) {
        console.error('Error updating student:', error);
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Email or Roll Number already exists' });
        }
        res.status(500).json({ message: 'Error updating student' });
    }
});

// DELETE student (soft delete)
router.delete('/:id', authenticate, authorize('admin'), async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { isActive: false },
            { new: true }
        );

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json({ message: 'Student deleted successfully' });
    } catch (error) {
        console.error('Error deleting student:', error);
        res.status(500).json({ message: 'Error deleting student' });
    }
});

// Update student fee payment
router.patch('/:id/fee-payment', authenticate, authorize('admin', 'staff'), async (req, res) => {
    try {
        const { amount } = req.body;
        
        const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        student.fees.paidAmount += amount;
        student.fees.dueAmount = Math.max(0, student.fees.admissionFee + student.fees.monthlyFee - student.fees.paidAmount);

        await student.save();
        res.json(student);
    } catch (error) {
        console.error('Error updating fee payment:', error);
        res.status(500).json({ message: 'Error updating fee payment' });
    }
});

module.exports = router;
