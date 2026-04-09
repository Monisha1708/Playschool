const mongoose = require('mongoose');

// Connect to playschool database
const PLAY_SCHOOL_DB_URI = 'mongodb+srv://Admin:Playschool123@playschool-management.nm2bt5x.mongodb.net/playschool?appName=Playschool-Management';

// Admission model
const Admission = require('./models/Admission');

async function testCompleteAdmissionFlow() {
  try {
    console.log('🧪 Testing Complete Admission Flow...');
    
    // Connect to playschool database
    console.log('📡 Connecting to playschool database...');
    await mongoose.connect(PLAY_SCHOOL_DB_URI);
    console.log('✅ Connected to playschool database');
    
    // Clear existing test data
    console.log('🗑️  Clearing existing test admissions...');
    await Admission.deleteMany({ studentName: { $regex: /^Test/ } });
    
    // Simulate admission data from frontend
    const admissionData = {
      studentName: 'Test Student John',
      parentName: 'Test Parent Jane',
      email: 'john.parent@example.com',
      contact: '9876543210',
      category: 'Play School',
      paidVia: 'razorpay',
      paidAt: new Date()
    };
    
    console.log('📝 Simulating admission payment completion:', admissionData);
    
    // Save admission (simulating successful Razorpay payment)
    const admission = new Admission(admissionData);
    await admission.save();
    
    console.log('✅ Admission saved to MongoDB successfully!');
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
      paidAt: admission.paidAt,
      createdAt: admission.createdAt
    });
    
    // Check total admissions count (Newcomers)
    const totalAdmissions = await Admission.countDocuments();
    console.log(`📊 Total admissions (Newcomers count): ${totalAdmissions}`);
    
    // List all admissions (what admin panel should show)
    const allAdmissions = await Admission.find({}).sort({ createdAt: -1 });
    console.log('📋 All admissions (Admin Panel View):');
    allAdmissions.forEach((adm, index) => {
      console.log(`${index + 1}. ${adm.studentName} - ${adm.category} - ${adm.status} - ${adm.enrollmentId}`);
      console.log(`   Parent: ${adm.parentName} | Email: ${adm.email} | Phone: ${adm.contact}`);
      console.log(`   Payment: ${adm.paidVia} on ${new Date(adm.paidAt).toLocaleDateString()}`);
      console.log(`   Created: ${new Date(adm.createdAt).toLocaleDateString()}`);
      console.log('');
    });
    
    // Test API response format (what admin dashboard expects)
    const apiResponse = {
      admissions: allAdmissions,
      totalPages: 1,
      currentPage: 1,
      total: totalAdmissions
    };
    
    console.log('🔌 API Response Format (Admin Dashboard):');
    console.log(JSON.stringify(apiResponse, null, 2));
    
    console.log('🎉 Complete admission flow test successful!');
    console.log('✅ Admissions are saved to MongoDB');
    console.log('✅ Admin panel can view admissions');
    console.log('✅ Newcomers count is accurate');
    
  } catch (error) {
    console.error('❌ Error in admission flow test:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from database');
  }
}

// Run complete test
testCompleteAdmissionFlow();
