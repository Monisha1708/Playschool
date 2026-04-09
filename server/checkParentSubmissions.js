const mongoose = require('mongoose');

// Connect to playschool database
const PLAY_SCHOOL_DB_URI = 'mongodb+srv://Admin:Playschool123@playschool-management.nm2bt5x.mongodb.net/playschool?appName=Playschool-Management';

// Parent model
const Parent = require('./models/Parent');

async function checkParentSubmissions() {
  try {
    console.log('🔍 Checking parent submissions in playschool database...');
    
    // Connect to playschool database
    console.log('📡 Connecting to playschool database...');
    await mongoose.connect(PLAY_SCHOOL_DB_URI);
    console.log('✅ Connected to playschool database');
    
    // Fetch all parent submissions
    console.log('📊 Fetching parent submissions...');
    const parentSubmissions = await Parent.find({});
    
    console.log(`📋 Found ${parentSubmissions.length} parent submissions:`);
    
    if (parentSubmissions.length === 0) {
      console.log('❌ No parent submissions found in the database.');
      console.log('💡 Parent submissions will appear when parents fill out the Parent Corner form.');
    } else {
      parentSubmissions.forEach((submission, index) => {
        console.log(`\n${index + 1}. Parent Submission:`);
        console.log(`   ID: ${submission._id}`);
        console.log(`   Parent Name: ${submission.parentName}`);
        console.log(`   Child Name: ${submission.childName}`);
        console.log(`   Child Age: ${submission.childAge}`);
        console.log(`   Email: ${submission.email}`);
        console.log(`   Phone: ${submission.phone}`);
        console.log(`   Message: ${submission.message}`);
        console.log(`   Status: ${submission.status}`);
        console.log(`   Created: ${submission.createdAt}`);
      });
    }
    
  } catch (error) {
    console.error('❌ Error checking parent submissions:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from database');
  }
}

// Run check
checkParentSubmissions();
