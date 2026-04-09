const mongoose = require('mongoose');

// Connect to playschool database
const PLAY_SCHOOL_DB_URI = 'mongodb+srv://Admin:Playschool123@playschool-management.nm2bt5x.mongodb.net/playschool?appName=Playschool-Management';

async function testAdmissionAPI() {
  try {
    console.log('🧪 Testing Fixed Admission API...');
    
    // Connect to playschool database
    await mongoose.connect(PLAY_SCHOOL_DB_URI);
    console.log('✅ Connected to playschool database');
    
    // Test admission data (simulating frontend request)
    const admissionData = {
      studentName: 'Real Admission Student',
      parentName: 'Real Admission Parent',
      email: 'real.admission@example.com',
      contact: '9876543210',
      category: 'Play School',
      paidVia: 'razorpay',
      paidAt: new Date()
    };
    
    console.log('📝 Testing admission data:', admissionData);
    
    // Test the API endpoint directly
    const response = await fetch('http://localhost:5000/api/admissions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(admissionData)
    });
    
    const result = await response.json();
    
    if (response.ok) {
      console.log('✅ Admission API working correctly!');
      console.log('📋 API Response:', result);
      
      // Check if admission was saved
      const Admission = require('./models/Admission');
      const totalAdmissions = await Admission.countDocuments();
      console.log(`📊 Total admissions in database: ${totalAdmissions}`);
      
      // List recent admissions
      const recentAdmissions = await Admission.find({}).sort({ createdAt: -1 }).limit(3);
      console.log('📋 Recent admissions:');
      recentAdmissions.forEach((adm, index) => {
        console.log(`${index + 1}. ${adm.studentName} - ${adm.category} - ${adm.status} - ${adm.enrollmentId}`);
        console.log(`   Parent: ${adm.parentName} | Email: ${adm.email} | Phone: ${adm.contact}`);
        console.log(`   Payment: ${adm.paidVia} on ${new Date(adm.paidAt).toLocaleDateString()}`);
        console.log(`   Created: ${new Date(adm.createdAt).toLocaleDateString()}`);
        console.log('');
      });
      
    } else {
      console.log('❌ API Error:', result);
    }
    
  } catch (error) {
    console.error('❌ Error testing admission API:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from database');
  }
}

// Run test
testAdmissionAPI();
