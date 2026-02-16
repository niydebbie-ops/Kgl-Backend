const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management and authentication
 */

/**
 * @swagger
 * /users/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 example: manager1
 *               email:
 *                 type: string
 *                 example: manager1@example.com
 *               password:
 *                 type: string
 *                 example: password123
 *               role:
 *                 type: string
 *                 enum: [Manager, SalesAgent]
 *                 example: Manager
 *     responses:
 *       201:
 *         description: User registered successfully
 *         content:
 *           application/json:
 *             example:
 *               message: "User registered successfully"
 *               data:
 *                 _id: "65cabc1234ef567890abcd12"
 *                 username: "manager1"
 *                 email: "manager1@example.com"
 *                 role: "Manager"
 *       400:
 *         description: Validation error
 *
 * /users/login:
 *   post:
 *     summary: Login user and get JWT token
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: manager1@example.com
 *               password:
 *                 type: string
 *                 example: password123
 *     responses:
 *       200:
 *         description: Login successful, returns JWT
 *         content:
 *           application/json:
 *             example:
 *               message: "Login successful"
 *               token: "eyJhbGciOiJIUzI1NiIs..."
 *       401:
 *         description: Invalid credentials
 */

// Register new user
router.post('/register', async (req, res) => {
  try {
    console.log("📥 Incoming registration:", req.body);

    const user = new User(req.body);
    await user.save();

    // Don’t return the password in the response
    const { _id, username, email, role } = user;
    res.status(201).json({
      message: 'User registered successfully',
      data: { _id, username, email, role }
    });
  } catch (error) {
    console.error("❌ Registration error:", error);
    res.status(400).json({ message: 'Error registering user', error: error.message });
  }
});

// Login user (temporary plain-text comparison)
router.post('/login', async (req, res) => {
  try {
    console.log("🔑 Login attempt:", req.body);

    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    // ⚠️ TEMPORARY: plain text comparison
    const isMatch = user.password === password;

    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.status(200).json({ message: 'Login successful', token });
  } catch (error) {
    console.error("❌ Login error:", error);
    res.status(500).json({ message: 'Error logging in', error: error.message });
  }
});

module.exports = router;
