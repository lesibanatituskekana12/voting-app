const express = require('express');
const router = express.Router();
const Poll = require('../models/Poll');
const auth = require('../middleware/auth');

// Create poll
router.post('/', auth, async (req, res) => {
  const { question, options } = req.body;
  const poll = new Poll({ question, options: options.map(o => ({ option: o })), user: req.user });
  await poll.save();
  res.json({ poll, shareUrl: `${process.env.CLIENT_URL}/poll/${poll.shareId}` });
});

// Get my polls
router.get('/my', auth, async (req, res) => {
  const polls = await Poll.find({ user: req.user });
  res.json(polls);
});

// Get all polls (public)
router.get('/', async (req, res) => {
  const polls = await Poll.find();
  res.json(polls);
});

// Get poll by shareId
router.get('/share/:shareId', async (req, res) => {
  const poll = await Poll.findOne({ shareId: req.params.shareId });
  if (!poll) return res.status(404).json({ msg: 'Poll not found' });
  res.json(poll);
});

// Vote
router.post('/vote/:shareId', async (req, res) => {
  const { option } = req.body;
  const poll = await Poll.findOne({ shareId: req.params.shareId });
  if (!poll) return res.status(404).json({ msg: 'Poll not found' });

  const pollOption = poll.options.find(o => o.option === option);
  if (!pollOption) return res.status(400).json({ msg: 'Option not found' });

  pollOption.votes += 1;
  await poll.save();
  res.json(poll);
});

// Add new option
router.post('/:id/options', auth, async (req, res) => {
  const { option } = req.body;
  const poll = await Poll.findById(req.params.id);
  if (!poll) return res.status(404).json({ msg: 'Poll not found' });
  if (poll.user.toString() !== req.user) return res.status(401).json({ msg: 'Unauthorized' });

  poll.options.push({ option, votes: 0 });
  await poll.save();
  res.json(poll);
});

// Delete poll
router.delete('/:id', auth, async (req, res) => {
  const poll = await Poll.findById(req.params.id);
  if (!poll) return res.status(404).json({ msg: 'Poll not found' });
  if (poll.user.toString() !== req.user) return res.status(401).json({ msg: 'Unauthorized' });

  await poll.remove();
  res.json({ msg: 'Poll deleted' });
});

module.exports = router;
