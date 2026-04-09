const mongoose = require('mongoose');

const admissionFeesSchema = new mongoose.Schema({
  play: {
    type: Number,
    required: true,
    default: 30000
  },
  nursery: {
    type: Number,
    required: true,
    default: 36000
  },
  jrkg: {
    type: Number,
    required: true,
    default: 48000
  },
  srkg: {
    type: Number,
    required: true,
    default: 60000
  },
  daycare: {
    type: Number,
    required: true,
    default: 36000
  },
  lastUpdatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Create a singleton admission fees document
admissionFeesSchema.statics.getFees = async function() {
  let fees = await this.findOne();
  if (!fees) {
    fees = await this.create({});
  }
  return fees;
};

module.exports = mongoose.model('AdmissionFees', admissionFeesSchema);
