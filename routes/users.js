const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Get user profile
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Follow a user
router.post('/:id/follow', async (req, res) => {
  try {
    const { followerId } = req.body;
    const userToFollow = await User.findById(req.params.id);
    const follower = await User.findById(followerId);

    if (!userToFollow || !follower) return res.status(404).json({ message: 'User not found' });
    if (userToFollow.followers.includes(followerId)) {
      return res.status(400).json({ message: 'Already following' });
    }

    userToFollow.followers.push(followerId);
    follower.following.push(req.params.id);
    await userToFollow.save();
    await follower.save();

    res.json({ message: 'Followed successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Unfollow a user
router.post('/:id/unfollow', async (req, res) => {
  try {
    const { followerId } = req.body;
    const userToUnfollow = await User.findById(req.params.id);
    const follower = await User.findById(followerId);

    if (!userToUnfollow || !follower) return res.status(404).json({ message: 'User not found' });

    userToUnfollow.followers = userToUnfollow.followers.filter(id => id.toString() !== followerId);
    follower.following = follower.following.filter(id => id.toString() !== req.params.id);
    await userToUnfollow.save();
    await follower.save();

    res.json({ message: 'Unfollowed successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;