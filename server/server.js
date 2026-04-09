const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
    maxPoolSize: 10,
    minPoolSize: 2,
    maxIdleTimeMS: 30000,
})
.then(() => {
    console.log('✅ Connected to MongoDB Atlas successfully');
    console.log(`📊 Database: ${mongoose.connection.name}`);
})
.catch((error) => {
    console.error('❌ MongoDB connection error details:');
    console.error('Error Code:', error.code);
    console.error('Error Name:', error.name);
    console.error('Error Message:', error.message);
    
    if (error.code === 8000) {
        console.log('💡 Possible solutions:');
        console.log('   1. Check if your IP is whitelisted in MongoDB Atlas');
        console.log('   2. Verify database user credentials');
        console.log('   3. Check if cluster is running');
    }
    
    console.log('⚠️  Server will continue running without database connection...');
});

// Import routes
const authRoutes = require('./routes/auth');
const facultyRoutes = require('./routes/faculty');
const studentRoutes = require('./routes/student');
const contactRoutes = require('./routes/contact');
const galleryRoutes = require('./routes/gallery');
const curriculumRoutes = require('./routes/curriculum');
const admissionFeesRoutes = require('./routes/admission-fees');
const parentCornerRoutes = require('./routes/parent-corner');
const schoolContactRoutes = require('./routes/school-contact');
const parentsRoutes = require('./routes/parents');
const parentQueriesRoutes = require('./routes/parentQueries');
const admissionsRoutes = require('./routes/admissions');
const { authenticate } = require('./middleware/auth');

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/faculty', facultyRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/curriculum', curriculumRoutes);
app.use('/api/admission-fees', admissionFeesRoutes);
app.use('/api/parent-corner', parentCornerRoutes);
app.use('/api/school-contact', schoolContactRoutes);
app.use('/api/parents', parentsRoutes);
app.use('/api/parent-queries', parentQueriesRoutes);
app.use('/api/admissions', admissionsRoutes);

// Dashboard stats endpoint
app.get('/api/dashboard/stats', authenticate, async (req, res) => {
    try {
        // Check if MongoDB is connected
        if (mongoose.connection.readyState !== 1) {
            return res.json({
                faculties: 0,
                curriculum: 0,
                newcomers: 0,
                parentsQueries: 0,
                message: 'Database not connected - showing default values'
            });
        }

        const Faculty = require('./models/Faculty');
        const Admission = require('./models/Admission');
        const ContactInfo = require('./models/ContactInfo');
        const Curriculum = require('./models/Curriculum');
        
        const facultyCount = await Faculty.countDocuments();
        const admissionCount = await Admission.countDocuments();
        const newcomerCount = admissionCount; // Use admissions as newcomers
        const contactQueriesCount = await ContactInfo.countDocuments();
        
        // Get curriculum count from database
        const curriculumDoc = await Curriculum.getCurriculum();
        const curriculumCount = curriculumDoc && curriculumDoc.programs ? curriculumDoc.programs.length : 0;

        res.json({
            faculties: facultyCount,
            curriculum: curriculumCount,
            newcomers: newcomerCount,
            parentsQueries: contactQueriesCount
        });
    } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        res.status(500).json({ message: 'Error fetching dashboard stats' });
    }
});

// Basic route for testing
app.get('/', (req, res) => {
    res.json({ message: 'Playschool Management Server is running!' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
