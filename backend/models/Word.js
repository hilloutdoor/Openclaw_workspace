const mongoose = require('mongoose');

const wordSchema = new mongoose.Schema({
  // 单词基本信息
  word: { type: String, required: true, unique: true },
  phonetic: { type: String, required: true }, // 音标
  definition: { type: String, required: true }, // 定义
  partOfSpeech: { type: String, required: true }, // 词性
  example: { type: String, required: true }, // 例句
  
  // 学习相关数据
  difficulty: { type: Number, default: 1, min: 1, max: 5 }, // 难度等级
  frequency: { type: Number, default: 0 }, // 使用频率
  category: { type: String, default: 'general' }, // 分类（日常、商务、学术等）
  
  // 发音参考
  audioUrl: { type: String }, // 发音音频URL
  
  // 元数据
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// 创建索引以提高查询性能
wordSchema.index({ word: 1 });
wordSchema.index({ category: 1, difficulty: 1 });

module.exports = mongoose.model('Word', wordSchema);