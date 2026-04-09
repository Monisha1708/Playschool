const mongoose = require('mongoose');

// Connection strings
const TEST_DB_URI = 'mongodb+srv://Admin:Playschool123@playschool-management.nm2bt5x.mongodb.net/test?appName=Playschool-Management';
const PLAY_SCHOOL_DB_URI = 'mongodb+srv://Admin:Playschool123@playschool-management.nm2bt5x.mongodb.net/playschool?appName=Playschool-Management';

// Models
const Faculty = require('./models/Faculty');
const Curriculum = require('./models/Curriculum');
const AdmissionFees = require('./models/AdmissionFees');
const Parent = require('./models/Parent');
const ParentCorner = require('./models/ParentCorner');
const SchoolContact = require('./models/SchoolContact');
const ContactInfo = require('./models/ContactInfo');
const Gallery = require('./models/Gallery');

async function migrateData() {
  try {
    console.log('🔄 Starting data migration from test to playschool database...');
    
    // Connect to test database
    console.log('📡 Connecting to test database...');
    await mongoose.connect(TEST_DB_URI);
    console.log('✅ Connected to test database');
    
    // Fetch all data from test database
    console.log('📊 Fetching data from test database...');
    
    const faculties = await Faculty.find({});
    const curriculums = await Curriculum.find({});
    const admissionFees = await AdmissionFees.find({});
    const parents = await Parent.find({});
    const parentCorners = await ParentCorner.find({});
    const schoolContacts = await SchoolContact.find({});
    const contactInfos = await ContactInfo.find({});
    const galleries = await Gallery.find({});
    
    console.log(`📋 Found ${faculties.length} faculties`);
    console.log(`📋 Found ${curriculums.length} curriculums`);
    console.log(`📋 Found ${admissionFees.length} admission fees`);
    console.log(`📋 Found ${parents.length} parents`);
    console.log(`📋 Found ${parentCorners.length} parent corners`);
    console.log(`📋 Found ${schoolContacts.length} school contacts`);
    console.log(`📋 Found ${contactInfos.length} contact infos`);
    console.log(`📋 Found ${galleries.length} galleries`);
    
    // Disconnect from test database
    await mongoose.disconnect();
    console.log('🔌 Disconnected from test database');
    
    // Connect to playschool database
    console.log('📡 Connecting to playschool database...');
    await mongoose.connect(PLAY_SCHOOL_DB_URI);
    console.log('✅ Connected to playschool database');
    
    // Insert data into playschool database
    console.log('💾 Inserting data into playschool database...');
    
    if (faculties.length > 0) {
      await Faculty.insertMany(faculties);
      console.log(`✅ Migrated ${faculties.length} faculties`);
    }
    
    if (curriculums.length > 0) {
      await Curriculum.insertMany(curriculums);
      console.log(`✅ Migrated ${curriculums.length} curriculums`);
    }
    
    if (admissionFees.length > 0) {
      await AdmissionFees.insertMany(admissionFees);
      console.log(`✅ Migrated ${admissionFees.length} admission fees`);
    }
    
    if (parents.length > 0) {
      await Parent.insertMany(parents);
      console.log(`✅ Migrated ${parents.length} parents`);
    }
    
    if (parentCorners.length > 0) {
      await ParentCorner.insertMany(parentCorners);
      console.log(`✅ Migrated ${parentCorners.length} parent corners`);
    }
    
    if (schoolContacts.length > 0) {
      await SchoolContact.insertMany(schoolContacts);
      console.log(`✅ Migrated ${schoolContacts.length} school contacts`);
    }
    
    if (contactInfos.length > 0) {
      await ContactInfo.insertMany(contactInfos);
      console.log(`✅ Migrated ${contactInfos.length} contact infos`);
    }
    
    if (galleries.length > 0) {
      await Gallery.insertMany(galleries);
      console.log(`✅ Migrated ${galleries.length} galleries`);
    }
    
    console.log('🎉 Data migration completed successfully!');
    
  } catch (error) {
    console.error('❌ Migration failed:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from playschool database');
  }
}

// Run migration
migrateData();
