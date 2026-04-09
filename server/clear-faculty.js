const mongoose = require('mongoose');
require('dotenv').config();

async function clearFacultyData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    const Faculty = require('./models/Faculty');
    
    // Clear all existing faculty data
    const result = await Faculty.deleteMany({});
    console.log(`✅ Cleared ${result.deletedCount} faculty members from database`);
    
    console.log('📝 Database is now empty - only manually added faculty will appear');
    
  } catch (error) {
    console.error('Error clearing faculty data:', error);
  } finally {
    await mongoose.connection.close();
  }
}

clearFacultyData();
