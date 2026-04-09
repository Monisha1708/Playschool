const mongoose = require('mongoose');

const schoolContactSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
    default: 'info@gurukulam.com'
  },
  phone1: {
    type: String,
    required: true,
    trim: true,
    default: '+91-98765-43210'
  },
  phone2: {
    type: String,
    trim: true,
    default: '+91-87654-32109'
  },
  address: {
    type: String,
    trim: true,
    default: '123 School Street, Education City, State - 123456'
  },
  city: {
    type: String,
    trim: true,
    default: 'Education City'
  },
  state: {
    type: String,
    trim: true,
    default: 'State'
  },
  pincode: {
    type: String,
    trim: true,
    default: '123456'
  },
  mapUrl: {
    type: String,
    trim: true,
    default: ''
  },
  workingHours: {
    type: String,
    trim: true,
    default: 'Monday to Friday: 9:00 AM - 6:00 PM'
  },
  lastUpdatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Create a singleton school contact document
schoolContactSchema.statics.getContactInfo = async function() {
  let contactInfo = await this.findOne();
  if (!contactInfo) {
    contactInfo = await this.create({});
  }
  return contactInfo;
};

module.exports = mongoose.model('SchoolContact', schoolContactSchema);
