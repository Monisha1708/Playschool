const mongoose = require('mongoose');

const curriculumSchema = new mongoose.Schema({
  overview: {
    type: String,
    default: 'Our comprehensive curriculum is designed to nurture young minds through play-based learning, creative exploration, and structured educational activities.'
  },
  programs: [{
    title: {
      type: String,
      required: true
    },
    age: {
      type: String,
      required: true
    },
    shortDescription: {
      type: String,
      required: true
    },
    features: [{
      type: String
    }],
    image: {
      type: String,
      default: ''
    }
  }],
  lastUpdatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Create a singleton curriculum document
curriculumSchema.statics.getCurriculum = async function() {
  let curriculum = await this.findOne();
  if (!curriculum) {
    curriculum = await this.create({});
  }
  return curriculum;
};

module.exports = mongoose.model('Curriculum', curriculumSchema);
