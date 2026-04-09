const mongoose = require('mongoose');
require('dotenv').config();

async function testConnection() {
    console.log('🔍 Testing MongoDB Atlas connection...');
    console.log('📋 Connection String:', process.env.MONGODB_URI?.replace(/:([^:@]+)@/, ':***@'));
    
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 10000,
        });
        
        console.log('✅ Connection successful!');
        console.log('📊 Database name:', conn.connection.name);
        console.log('🌐 Host:', conn.connection.host);
        console.log('🔌 Port:', conn.connection.port);
        
        // Test creating a simple document
        const testSchema = new mongoose.Schema({
            name: String,
            timestamp: { type: Date, default: Date.now }
        });
        const TestModel = mongoose.model('Test', testSchema);
        
        const testDoc = await TestModel.create({ name: 'Connection Test' });
        console.log('✅ Document creation successful:', testDoc._id);
        
        await TestModel.deleteOne({ _id: testDoc._id });
        console.log('✅ Document deletion successful');
        
        await mongoose.disconnect();
        console.log('🔌 Disconnected successfully');
        
    } catch (error) {
        console.error('❌ Connection failed:');
        console.error('   Error Code:', error.code);
        console.error('   Error Name:', error.name);
        console.error('   Error Message:', error.message);
        
        if (error.code === 8000) {
            console.log('\n💡 AtlasError (8000) - Common causes:');
            console.log('   1. IP not whitelisted in Atlas Network Access');
            console.log('   2. Incorrect username/password');
            console.log('   3. Database user not created or has wrong permissions');
            console.log('   4. Cluster is paused or not running');
        }
        
        if (error.name === 'MongoServerError') {
            console.log('\n💡 MongoServerError - Authentication likely failed');
            console.log('   Check username and password in connection string');
        }
        
        process.exit(1);
    }
}

testConnection();
