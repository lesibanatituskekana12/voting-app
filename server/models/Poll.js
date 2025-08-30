const mongoose = require('mongoose');
const { nanoid } = require('nanoid');

const PollSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{ option: String, votes: { type: Number, default: 0 } }],
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  shareId: { type: String, default: () => nanoid(8), unique: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Poll', PollSchema);
