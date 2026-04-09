const mongoose = require('mongoose');

// Connect to playschool database
const PLAY_SCHOOL_DB_URI = 'mongodb+srv://Admin:Playschool123@playschool-management.nm2bt5x.mongodb.net/playschool?appName=Playschool-Management';

// Admission model
const Admission = require('./models/Admission');

async function testAdmissionAPI() {
  try {
    console.log('🧪 Testing Admission API...');
    
    // Connect to playschool database
    console.log('📡 Connecting to playschool database...');
    await mongoose.connect(PLAY_SCHOOL_DB_URI);
    console.log('✅ Connected to playschool database');
    
    // Test admission data
    const testAdmission = {
      studentName: 'Test Student',
      parentName: 'Test Parent',
      email: 'test@example.com',
      contact: '1234567890',
      category: 'Play School',
      paidVia: 'razorpay',
      paidAt: new Date()
    };
    
    console.log('📝 Creating test admission:', testAdmission);
    
    // Create test admission
    const admission = new Admission(testAdmission);
    await admission.save();
    
    console.log('✅ Test admission created successfully!');
    console.log('📋 Admission details:', {
      id: admission._id,
      studentName: admission.studentName,
      parentName: admission.parentName,
      email: admission.email,
      contact: admission.contact,
      category: admission.category,
      paidVia: admission.paidVia,
      status: admission.status,
      enrollmentId: admission.enrollmentId,
      createdAt: admission.createdAt
    });
    
    // Count all admissions
    const totalAdmissions = await Admission.countDocuments();
    console.log(`📊 Total admissions in database: ${totalAdmissions}`);
    
    // List all admissions
    const allAdmissions = await Admission.find({});
    console.log('📋 All admissions:');
    allAdmissions.forEach((adm, index) => {
      console.log(`${index + 1}. ${adm.studentName} - ${adm.category} - ${adm.status} - ${adm.enrollmentId}`);
    });
    
  } catch (error) {
    console.error('❌ Error testing admission API:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from database');
  }
}

// Run test
testAdmissionAPI();
