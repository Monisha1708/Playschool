const mongoose = require('mongoose');
require('dotenv').config();

async function testParentCorner() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    const ParentCorner = require('./models/ParentCorner');
    const result = await ParentCorner.getParentCorner();
    console.log('Parent Corner result:', JSON.stringify(result, null, 2));
    
  } catch (error) {
    console.error('Test error:', error);
  } finally {
    await mongoose.connection.close();
  }
}

testParentCorner();
