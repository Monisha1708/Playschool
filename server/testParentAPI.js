const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

// Connect to playschool database
const PLAY_SCHOOL_DB_URI = 'mongodb+srv://Admin:Playschool123@playschool-management.nm2bt5x.mongodb.net/playschool?appName=Playschool-Management';

// Parent model and User model
const Parent = require('./models/Parent');
const User = require('./models/User');

async function testParentSubmissionsAPI() {
  try {
    console.log('🧪 Testing Parent Submissions API...');
    
    // Connect to database
    await mongoose.connect(PLAY_SCHOOL_DB_URI);
    console.log('✅ Connected to database');
    
    // Check if admin user exists
    const adminUser = await User.findOne({ username: 'admin' });
    if (!adminUser) {
      console.log('❌ Admin user not found');
      return;
    }
    console.log('✅ Admin user found:', adminUser.username);
    
    // Generate admin token
    const token = jwt.sign(
      { userId: adminUser._id },
      'change_this_to_a_long_random_string',
      { expiresIn: '24h' }
    );
    console.log('✅ Generated admin token');
    
    // Check parent submissions directly
    const parentSubmissions = await Parent.find({});
    console.log(`📊 Found ${parentSubmissions.length} parent submissions in database`);
    
    if (parentSubmissions.length > 0) {
      parentSubmissions.forEach((sub, index) => {
        console.log(`\n${index + 1}. ${sub.parentName} - ${sub.childName}`);
        console.log(`   Status: ${sub.status}`);
        console.log(`   Created: ${sub.createdAt}`);
      });
    }
    
    // Test API simulation
    console.log('\n🔍 Simulating API call with admin token...');
    console.log('Token:', token.substring(0, 20) + '...');
    console.log('This should work the same as the frontend API call');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from database');
  }
}

testParentSubmissionsAPI();
