require('dotenv').config();
const mongoose = require('mongoose');
const Curriculum = require('../models/Curriculum');
const AdmissionFees = require('../models/AdmissionFees');
const ParentCorner = require('../models/ParentCorner');
const SchoolContact = require('../models/SchoolContact');

async function seedInitialData() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
    });
    console.log('✅ Connected to MongoDB');

    console.log('🌱 Starting to seed initial data...');

    // Seed Curriculum
    const curriculum = await Curriculum.getCurriculum();
    curriculum.overview = 'Our comprehensive curriculum is designed to nurture young minds through play-based learning, creative exploration, and structured educational activities. We focus on holistic development covering cognitive, social, emotional, and physical growth.';
    curriculum.programs = [
      {
        title: 'Play School',
        age: '2-3 Years',
        shortDescription: 'A gentle start for toddlers with safe, joyful exploration.',
        features: [
          'Safe Play Environment',
          'Sensory Activities',
          'Music & Movement',
          'Story Time',
          'Art & Craft',
          'Social Development'
        ],
        image: ''
      },
      {
        title: 'Jr.KG',
        age: '3-4 Years',
        shortDescription: 'Foundation learning with phonics, basic numeracy, hands-on activities, and confidence building.',
        features: [
          'Phonics & Letter Recognition',
          'Basic Numeracy Skills',
          'Hands-On Learning',
          'Confidence Building',
          'Creative Activities',
          'Social Interaction'
        ],
        image: ''
      },
      {
        title: 'Sr.KG',
        age: '4-5 Years',
        shortDescription: 'School readiness with projects, advanced phonics, writing skills, and problem-solving activities.',
        features: [
          'Advanced Phonics',
          'Writing Skills',
          'Problem-Solving Activities',
          'School Readiness',
          'Project-Based Learning',
          'Critical Thinking'
        ],
        image: ''
      },
      {
        title: 'DayCare',
        age: '1.5-6 Years',
        shortDescription: 'Safe and caring environment with fun activities, storytelling, music, and creative play.',
        features: [
          'Safe Environment',
          'Fun Activities',
          'Storytelling Sessions',
          'Music & Dance',
          'Creative Play',
          'Caring Staff'
        ],
        image: ''
      }
    ];
    await curriculum.save();
    console.log('✅ Curriculum data seeded');

    // Seed Admission Fees
    const fees = await AdmissionFees.getFees();
    fees.play = 30000;
    fees.nursery = 36000;
    fees.jrkg = 48000;
    fees.srkg = 60000;
    fees.daycare = 36000;
    await fees.save();
    console.log('✅ Admission fees data seeded');

    // Seed Parent Corner
    const parentCorner = await ParentCorner.getParentCorner();
    parentCorner.importantInfo = '📢 **Important Notice**: Admissions for the academic year 2024-25 are now open! Please visit the admin office for application forms. Last date for submission: March 31, 2024.\n\n🎒 **School Timings**: Monday to Friday - 9:00 AM to 12:30 PM | Daycare: 12:30 PM to 6:00 PM\n\n📞 **For queries**: Call us at +91-98765-43210 or email info@gurukulam.com';
    parentCorner.sections = [
      {
        title: 'School Timings',
        content: 'Monday to Friday: 9:00 AM - 12:30 PM\nDaycare: 12:30 PM - 6:00 PM\nSaturday & Sunday: Closed\n\nPlease ensure students arrive 10 minutes before class time.',
        order: 1
      },
      {
        title: 'Uniform Guidelines',
        content: 'Comfortable and appropriate school uniform is mandatory for all students.\n\n**Summer Uniform**:\n- White shirt with school logo\n- Blue shorts/skirt\n- White socks and black shoes\n- Blue school tie\n\n**Winter Uniform**:\n- White shirt with school logo\n- Blue trousers/skirt\n- School sweater\n- White socks and black shoes\n\nUniforms are available at the school office.',
        order: 2
      },
      {
        title: 'Parent-Teacher Meetings',
        content: 'Regular parent-teacher meetings are conducted every second Saturday of the month from 9:00 AM to 12:00 PM.\n\n**Meeting Schedule**:\n- First Saturday: Class feedback and progress discussion\n- Second Saturday: Open house for all parents\n- Third Saturday: Subject-specific discussions\n- Fourth Saturday: Activity and performance showcase\n\nParents are requested to attend these meetings regularly to stay updated about their child\'s progress.',
        order: 3
      },
      {
        title: 'Fee Payment Schedule',
        content: 'Fees are payable in quarterly installments:\n\n**Q1 (April-June)**: Due by April 10th\n**Q2 (July-September)**: Due by July 10th\n**Q3 (October-December)**: Due by October 10th\n**Q4 (January-March)**: Due by January 10th\n\n**Payment Methods**:\n- Cash (at school office)\n- Bank Transfer\n- UPI/Paytm\n- Cheque (in favor of "Gurukulam Playschool")\n\nLate payment fee of ₹500 will be charged after the due date.',
        order: 4
      },
      {
        title: 'Health & Safety Guidelines',
        content: 'Student health and safety are our top priorities:\n\n**Medical Requirements**:\n- Updated vaccination certificate mandatory\n- Medical fitness certificate required at admission\n- Emergency contact details must be updated regularly\n\n**Safety Measures**:\n- CCTV surveillance in all classrooms and play areas\n- Trained staff for first aid and emergency response\n- Regular safety drills conducted\n- Child-safe infrastructure and equipment\n\n**Health Guidelines**:\n- Sick children should not be sent to school\n- Inform school immediately about contagious diseases\n- Keep emergency medicines with school nurse if required',
        order: 5
      },
      {
        title: 'Homework & Study Guidelines',
        content: 'Homework is designed to reinforce classroom learning:\n\n**Homework Schedule**:\n- Play School: No formal homework\n- Pre School: Simple drawing/coloring activities\n- LKG: Basic writing and reading practice (15 mins/day)\n- UKG: Subject-specific homework (30 mins/day)\n\n**Parent Guidelines**:\n- Create a quiet study space at home\n- Establish a regular homework routine\n- Review completed work daily\n- Encourage independent learning\n- Contact teachers for any academic concerns\n\n**Study Materials**:\n- All textbooks and notebooks provided by school\n- Additional practice worksheets available on request\n- Online learning resources accessible through parent portal',
        order: 6
      }
    ];
    await parentCorner.save();
    console.log('✅ Parent Corner data seeded');

    // Seed School Contact
    const contact = await SchoolContact.getContactInfo();
    contact.email = 'info@gurukulam.com';
    contact.phone1 = '+91-98765-43210';
    contact.phone2 = '+91-87654-32109';
    contact.address = '27, Shakthivel Nagar 2nd Main Road';
    contact.city = 'Puzhal';
    contact.state = 'Chennai';
    contact.pincode = '600066';
    contact.mapUrl = 'https://www.google.com/maps?q=27,+Shakthivel+Nagar+2nd+Main+Road,+Puzhal,+Chennai+-+600066';
    contact.workingHours = 'Monday to Friday: 9:00 AM - 6:00 PM | Saturday: 9:00 AM - 1:00 PM | Sunday: Closed';
    await contact.save();
    console.log('✅ School Contact data seeded');

    console.log('🎉 All initial data seeded successfully!');
    console.log('\n📊 Summary of seeded data:');
    console.log('- Curriculum: 4 programs with overview');
    console.log('- Admission Fees: Fee structure for all classes');
    console.log('- Parent Corner: 6 information sections');
    console.log('- School Contact: Complete contact information');
    console.log('- Faculty: Empty (add manually through admin)');

  } catch (error) {
    console.error('❌ Error seeding data:', error);
  } finally {
    mongoose.connection.close();
  }
}

// Run the seeding function
seedInitialData();
