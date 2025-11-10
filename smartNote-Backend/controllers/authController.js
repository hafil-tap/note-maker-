// smartnotes-api/controllers/authController.js
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Helper function to generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// @desc    Register a new user
// @route   POST /api/auth/register
exports.registerUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: 'User already exists' });
        }

        user = await User.create({ email, password });

        // Don't send the hashed password in the response
        res.status(201).json({
            _id: user._id,
            email: user.email,
            token: generateToken(user._id),
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error during registration' });
    }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
//exports.loginUser = async (req, res) => {
 //   const { email, password } = req.body;
//    try {
//        const user = await User.findOne({ email });
//
 //       if (user && (await user.matchPassword(password))) {
 //           res.json({
 //               _id: user._id,
 //               email: user.email,
 //               token: generateToken(user._id),
 //           });
 //       } else {
 //           res.status(401).json({ message: 'Invalid email or password' });
 //       }
 //   } catch (error) {
 //       res.status(500).json({ message: 'Server error during login' });
 //   }
//};

// smartnotes-api/controllers/authController.js

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
exports.loginUser = async (req, res) => {
    const { email, password } = req.body;
    
    // ⬇️ DEBUGGING STEP 1: Log the incoming request data
    console.log('Attempting login for:', email); 
    
    try {
        const user = await User.findOne({ email });

        // ⬇️ DEBUGGING STEP 2: Check if the user was found
        if (!user) {
            console.log('Login FAILED: User not found in DB:', email);
            return res.status(401).json({ message: 'Invalid email or password' });
        }
        
        // ⬇️ DEBUGGING STEP 3: Verify the password
        const passwordsMatch = await user.matchPassword(password);

        if (passwordsMatch) {
            console.log('Login SUCCESS for:', email); // 🥳
            res.json({
                _id: user._id,
                email: user.email,
                token: generateToken(user._id),
            });
        } else {
            console.log('Login FAILED: Passwords do NOT match for:', email); // 🔑
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        console.error('Server error during login:', error); // 🚨
        res.status(500).json({ message: 'Server error during login' });
    }
};