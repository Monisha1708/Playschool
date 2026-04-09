const mongoose = require('mongoose');

// Connect to playschool database
const PLAY_SCHOOL_DB_URI = 'mongodb+srv://Admin:Playschool123@playschool-management.nm2bt5x.mongodb.net/playschool?appName=Playschool-Management';

async function removeCollections() {
  try {
    console.log('🗑️  Starting collection removal...');
    
    // Connect to playschool database
    console.log('📡 Connecting to playschool database...');
    await mongoose.connect(PLAY_SCHOOL_DB_URI);
    console.log('✅ Connected to playschool database');
    
    // Get the database connection
    const db = mongoose.connection.db;
    
    // List all collections before removal
    console.log('📋 Current collections in database:');
    const collections = await db.listCollections().toArray();
    console.log(`Found ${collections.length} collections:`, collections.map(c => c.name));
    
    // Remove parentcorner collection
    try {
      console.log('🗑️  Removing parentcorner collection...');
      await db.collection('parentcorners').drop();
      console.log('✅ parentcorner collection removed successfully');
    } catch (error) {
      if (error.code === 26) {
        console.log('ℹ️  parentcorner collection does not exist');
      } else {
        console.error('❌ Error removing parentcorner collection:', error.message);
      }
    }
    
    // Remove galleries collection
    try {
      console.log('🗑️  Removing galleries collection...');
      await db.collection('galleries').drop();
      console.log('✅ galleries collection removed successfully');
    } catch (error) {
      if (error.code === 26) {
        console.log('ℹ️  galleries collection does not exist');
      } else {
        console.error('❌ Error removing galleries collection:', error.message);
      }
    }
    
    // List remaining collections
    console.log('\n📋 Remaining collections after removal:');
    const remainingCollections = await db.listCollections().toArray();
    console.log(`Found ${remainingCollections.length} collections:`, remainingCollections.map(c => c.name));
    
    console.log('\n🎉 Collection removal completed successfully!');
    
  } catch (error) {
    console.error('❌ Error during collection removal:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from database');
  }
}

// Run removal
removeCollections();
