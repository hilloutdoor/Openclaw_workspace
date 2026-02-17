const mongoose = require('mongoose');

const PhraseSchema = new mongoose.Schema({
  // 词组基本信息
  phrase: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  translation: {
    type: String,
    required: true,
    trim: true
  },
  example: {
    type: String,
    default: ''
  },
  exampleTranslation: {
    type: String,
    default: ''
  },
  
  // 分类和标签
  category: {
    type: String,
    enum: ['daily', 'business', 'travel', 'academic', 'idiom'],
    default: 'daily'
  },
  difficulty: {
    type: Number,
    min: 1,
    max: 5,
    default: 1
  },
  tags: [{
    type: String,
    trim: true
  }],
  
  // 学习相关
  frequency: {
    type: Number,
    default: 0
  },
  pronunciationAudio: {
    type: String, // 音频文件URL
    default: ''
  },
  
  // 管理信息
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// 索引优化
PhraseSchema.index({ phrase: 1 });
PhraseSchema.index({ category: 1, difficulty: 1 });
PhraseSchema.index({ tags: 1 });

module.exports = mongoose.model('Phrase', PhraseSchema);