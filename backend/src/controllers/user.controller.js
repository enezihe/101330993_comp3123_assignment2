// backend/src/controllers/user.controller.js

const User = require('../models/user.model');

// SIGNUP CONTROLLER
// Called by: POST /api/v1/user/signup
const signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res
        .status(400)
        .json({ message: 'Username, email and password are required' });
    }

    // normalize email
    const normalizedEmail = email.toLowerCase();

    // check if email already exists
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({ message: 'Email is already registered' });
    }

    // create user (password will be hashed by pre-save hook in user.model.js)
    const user = new User({
      username,
      email: normalizedEmail,
      password,
    });

    await user.save();

    console.log('Signup: user created with id =', user._id.toString());

    return res.status(201).json({
      message: 'User created successfully',
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (err) {
    console.error('Signup error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// LOGIN CONTROLLER
// Called by: POST /api/v1/user/login
const login = async (req, res) => {
  try {
    const { email, username, password } = req.body;

    if ((!email && !username) || !password) {
      return res
        .status(400)
        .json({ message: 'Email or username and password are required' });
    }

    const query = {};
    if (email) query.email = email.toLowerCase();
    if (username) query.username = username;

    // IMPORTANT: select('+password') because in schema password has select: false
    const user = await User.findOne(query).select('+password');

    if (!user) {
      console.log('Login: user not found for', query);
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    console.log('Login: found user', user.email);

    // use model helper comparePassword
    let passwordMatches = false;

    try {
      passwordMatches = await user.comparePassword(password);
      console.log('Login: password compare result =', passwordMatches);
    } catch (compareErr) {
      console.error('Password compare error:', compareErr);
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    if (!passwordMatches) {
      console.log('Login: password did not match');
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // simple session token (enough for assignment)
    const token = `token-${user._id}-${Date.now()}`;

    console.log('Login: success for', user.email);

    return res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = {
  signup,
  login,
};
