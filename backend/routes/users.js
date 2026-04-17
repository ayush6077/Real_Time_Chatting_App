const router = require('express').Router();
const User = require('../models/User');

// Get all users except current
router.get('/', async (req, res) => {
  try {
    const currentUserId = req.query.currentUserId;
    // We only send id and username, omit passwords!
    const query = currentUserId ? { _id: { $ne: currentUserId } } : {};
    const users = await User.find(query).select('-password');
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
