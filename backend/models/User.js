const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  learningProgress: {
    totalWordsLearned: { type: Number, default: 0 },
    totalPhrasesLearned: { type: Number, default: 0 },
    streakDays: { type: Number, default: 0 },
    lastActive: { type: Date, default: Date.now }
  },
  settings: {
    difficultyLevel: { type: String, default: 'beginner' }, // beginner, intermediate, advanced
    dailyGoal: { type: Number, default: 10 },
    notificationsEnabled: { type: Boolean, default: true }
  }
});

module.exports = mongoose.model('User', UserSchema);