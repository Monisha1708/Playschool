const mongoose = require('mongoose');

// Connection string for test database
const TEST_DB_URI = 'mongodb+srv://Admin:Playschool123@playschool-management.nm2bt5x.mongodb.net/test?appName=Playschool-Management';

async function deleteTestDatabase() {
  try {
    console.log('🗑️  Starting deletion of test database...');
    
    // Connect to test database
    console.log('📡 Connecting to test database...');
    await mongoose.connect(TEST_DB_URI);
    console.log('✅ Connected to test database');
    
    // Get the database connection
    const db = mongoose.connection.db;
    
    // List all collections in the test database
    console.log('📋 Listing collections in test database...');
    const collections = await db.listCollections().toArray();
    console.log(`Found ${collections.length} collections:`, collections.map(c => c.name));
    
    // Drop all collections
    for (const collection of collections) {
      console.log(`🗑️  Dropping collection: ${collection.name}`);
      await db.collection(collection.name).drop();
      console.log(`✅ Dropped collection: ${collection.name}`);
    }
    
    // Drop the entire database
    console.log('🗑️  Dropping test database...');
    await db.dropDatabase();
    console.log('✅ Test database deleted successfully!');
    
  } catch (error) {
    if (error.code === 26) {
      console.log('ℹ️  Test database does not exist or has already been deleted');
    } else {
      console.error('❌ Error deleting test database:', error);
    }
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from database');
  }
}

// Run deletion
deleteTestDatabase();
