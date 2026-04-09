const express = require('express');
const router = express.Router();

const User = require('../models/User');
const { authenticate, authorize, generateToken } = require('../middleware/auth');

router.post('/login', async (req, res) => {
    try {
        const { email, username, password } = req.body;

        if (!password || (!email && !username)) {
            return res.status(400).json({ message: 'Email/username and password are required.' });
        }

        const user = await User.findOne({
            ...(email ? { email: String(email).toLowerCase().trim() } : {}),
            ...(username ? { username: String(username).trim() } : {})
        });

        if (!user || !user.isActive) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        user.lastLogin = new Date();
        await user.save();

        const token = generateToken(user._id);

        res.json({
            token,
            user: user.toJSON()
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Login failed.' });
    }
});

router.post('/register', async (req, res) => {
    try {
        const existingUserCount = await User.countDocuments();

        if (existingUserCount > 0) {
            return authenticate(req, res, async () => {
                return authorize('admin')(req, res, async () => {
                    return createUser(req, res);
                });
            });
        }

        return createUser(req, res, { forceAdmin: true });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ message: 'Registration failed.' });
    }
});

async function createUser(req, res, options = {}) {
    const { forceAdmin = false } = options;

    const { username, email, password, role, fullName } = req.body;

    if (!username || !email || !password || !fullName) {
        return res.status(400).json({ message: 'username, email, password, fullName are required.' });
    }

    const user = new User({
        username: String(username).trim(),
        email: String(email).toLowerCase().trim(),
        password: String(password),
        role: forceAdmin ? 'admin' : (role || 'staff'),
        fullName: String(fullName).trim()
    });

    await user.save();

    const token = generateToken(user._id);

    return res.status(201).json({
        token,
        user: user.toJSON()
    });
}

router.get('/me', authenticate, async (req, res) => {
    res.json({ user: req.user });
});

module.exports = router;
