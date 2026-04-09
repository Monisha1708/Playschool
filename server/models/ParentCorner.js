const mongoose = require('mongoose');

const parentCornerSchema = new mongoose.Schema({
  sections: [{
    title: {
      type: String,
      required: true
    },
    content: {
      type: String,
      required: true
    },
    order: {
      type: Number,
      default: 0
    }
  }],
  importantInfo: {
    type: String,
    default: ''
  },
  lastUpdatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Create a singleton parent corner document
parentCornerSchema.statics.getParentCorner = async function() {
  let parentCorner = await this.findOne();
  if (!parentCorner) {
    parentCorner = await this.create({
      sections: [
        {
          title: 'School Timings',
          content: 'Monday to Friday: 9:00 AM to 12:30 PM\nDaycare: 12:30 PM to 6:00 PM',
          order: 1
        },
        {
          title: 'Uniform Guidelines',
          content: 'Comfortable and appropriate school uniform is mandatory for all students. Details available at school office.',
          order: 2
        },
        {
          title: 'Parent-Teacher Meetings',
          content: 'Regular parent-teacher meetings are conducted every second Saturday of the month.',
          order: 3
        }
      ]
    });
  }
  return parentCorner;
};

module.exports = mongoose.model('ParentCorner', parentCornerSchema);
