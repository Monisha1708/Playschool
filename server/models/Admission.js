const mongoose = require('mongoose');

const admissionSchema = new mongoose.Schema({
  studentName: {
    type: String,
    required: true,
    trim: true
  },
  parentName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  contact: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Play School', 'Jr.KG', 'Sr.KG', 'DayCare']
  },
  paidVia: {
    type: String,
    required: true,
    enum: ['razorpay', 'upi', 'card']
  },
  paidAt: {
    type: Date,
    required: true,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'enrolled'],
    default: 'confirmed'
  },
  enrollmentId: {
    type: String,
    required: false,
    unique: true
  }
}, {
  timestamps: true
});

// Generate enrollment ID before saving
admissionSchema.pre('save', function(next) {
  if (!this.enrollmentId) {
    this.enrollmentId = 'ADM' + Date.now();
  }
  next();
});

module.exports = mongoose.model('Admission', admissionSchema);
