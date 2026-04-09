const mongoose = require('mongoose');

// Connect to playschool database
const PLAY_SCHOOL_DB_URI = 'mongodb+srv://Admin:Playschool123@playschool-management.nm2bt5x.mongodb.net/playschool?appName=Playschool-Management';

// User model
const User = require('./models/User');

async function updateAdminUser() {
  try {
    console.log('🔄 Updating admin user...');
    
    // Connect to playschool database
    console.log('📡 Connecting to playschool database...');
    await mongoose.connect(PLAY_SCHOOL_DB_URI);
    console.log('✅ Connected to playschool database');
    
    // Check existing users
    console.log('👥 Checking existing users...');
    const existingUsers = await User.find({});
    console.log(`Found ${existingUsers.length} existing users:`);
    existingUsers.forEach(user => {
      console.log(`  - ${user.username} (${user.role})`);
    });
    
    // Create or update admin user
    const adminUsername = 'admin';
    const adminPassword = 'Admin@123'; // Updated password
    const adminEmail = 'admin@gurukulam.com'; // Updated email
    const adminFullName = 'Administrator';
    
    // Check if admin user already exists
    let adminUser = await User.findOne({ username: adminUsername });
    
    if (adminUser) {
      console.log('📝 Updating existing admin user...');
      adminUser.password = adminPassword;
      adminUser.email = adminEmail;
      adminUser.fullName = adminFullName;
      adminUser.role = 'admin';
      await adminUser.save();
      console.log('✅ Admin user updated successfully!');
    } else {
      console.log('👤 Creating new admin user...');
      adminUser = new User({
        username: adminUsername,
        password: adminPassword,
        email: adminEmail,
        fullName: adminFullName,
        role: 'admin'
      });
      await adminUser.save();
      console.log('✅ Admin user created successfully!');
    }
    
    // Display admin credentials
    console.log('\n🔑 Admin Login Credentials:');
    console.log('=========================');
    console.log(`Username: ${adminUsername}`);
    console.log(`Password: ${adminPassword}`);
    console.log(`Email: ${adminEmail}`);
    console.log(`Full Name: ${adminFullName}`);
    console.log(`Role: admin`);
    console.log('=========================');
    console.log('\n💡 You can now login with these credentials at: http://localhost:3000/#/admin/login');
    
  } catch (error) {
    console.error('❌ Error updating admin user:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from database');
  }
}

// Run update
updateAdminUser();
