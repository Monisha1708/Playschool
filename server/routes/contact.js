const express = require('express');
const router = express.Router();
const ContactInfo = require('../models/ContactInfo');
const { authenticate, authorize } = require('../middleware/auth');

// Get contact queries statistics
router.get('/stats/summary', authenticate, authorize('admin', 'staff'), async (req, res) => {
    try {
        const stats = await ContactInfo.aggregate([
            { $match: { isActive: true } },
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 }
                }
            }
        ]);

        const priorityStats = await ContactInfo.aggregate([
            { $match: { isActive: true } },
            {
                $group: {
                    _id: '$priority',
                    count: { $sum: 1 }
                }
            }
        ]);

        res.json({
            statusStats: stats,
            priorityStats: priorityStats
        });
    } catch (error) {
        console.error('Error fetching contact stats:', error);
        res.status(500).json({ message: 'Error fetching contact stats' });
    }
});

// GET all contact queries
router.get('/', authenticate, authorize('admin', 'staff'), async (req, res) => {
    try {
        const { status, priority, queryType } = req.query;
        let filter = { isActive: true };

        if (status) {
            filter.status = status;
        }

        if (priority) {
            filter.priority = priority;
        }

        if (queryType) {
            filter.queryType = queryType;
        }

        const contacts = await ContactInfo.find(filter).sort({ createdAt: -1 });
        res.json(contacts);
    } catch (error) {
        console.error('Error fetching contact queries:', error);
        res.status(500).json({ message: 'Error fetching contact queries' });
    }
});

// GET single contact query by ID
router.get('/:id', authenticate, authorize('admin', 'staff'), async (req, res) => {
    try {
        const contact = await ContactInfo.findById(req.params.id);
        if (!contact) {
            return res.status(404).json({ message: 'Contact query not found' });
        }
        res.json(contact);
    } catch (error) {
        console.error('Error fetching contact query:', error);
        res.status(500).json({ message: 'Error fetching contact query' });
    }
});

// POST create new contact query
router.post('/', async (req, res) => {
    try {
        const contact = new ContactInfo(req.body);
        const savedContact = await contact.save();
        res.status(201).json(savedContact);
    } catch (error) {
        console.error('Error creating contact query:', error);
        res.status(500).json({ message: 'Error creating contact query' });
    }
});

// PUT update contact query
router.put('/:id', authenticate, authorize('admin', 'staff'), async (req, res) => {
    try {
        const contact = await ContactInfo.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!contact) {
            return res.status(404).json({ message: 'Contact query not found' });
        }

        res.json(contact);
    } catch (error) {
        console.error('Error updating contact query:', error);
        res.status(500).json({ message: 'Error updating contact query' });
    }
});

// DELETE contact query (soft delete)
router.delete('/:id', authenticate, authorize('admin'), async (req, res) => {
    try {
        const contact = await ContactInfo.findByIdAndUpdate(
            req.params.id,
            { isActive: false },
            { new: true }
        );

        if (!contact) {
            return res.status(404).json({ message: 'Contact query not found' });
        }

        res.json({ message: 'Contact query deleted successfully' });
    } catch (error) {
        console.error('Error deleting contact query:', error);
        res.status(500).json({ message: 'Error deleting contact query' });
    }
});

// Update contact query status
router.patch('/:id/status', authenticate, authorize('admin', 'staff'), async (req, res) => {
    try {
        const { status, response, assignedTo } = req.body;
        
        const updateData = { status };
        if (response) {
            updateData.response = response;
            updateData.responseDate = new Date();
        }
        if (assignedTo) {
            updateData.assignedTo = assignedTo;
        }

        const contact = await ContactInfo.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!contact) {
            return res.status(404).json({ message: 'Contact query not found' });
        }

        res.json(contact);
    } catch (error) {
        console.error('Error updating contact status:', error);
        res.status(500).json({ message: 'Error updating contact status' });
    }
});

module.exports = router;
