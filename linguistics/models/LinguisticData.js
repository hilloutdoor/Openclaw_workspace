/**
 * 语言研究数据模型
 * 负责英语学习内容的语言学分析和标准化
 */

class LinguisticData {
  constructor() {
    this.phoneticSystem = 'IPA'; // 国际音标系统
    this.wordDifficultyLevels = {
      A1: 'Beginner',
      A2: 'Elementary', 
      B1: 'Intermediate',
      B2: 'Upper Intermediate',
      C1: 'Advanced',
      C2: 'Proficient'
    };
    
    this.phraseCategories = [
      'daily-conversation',
      'business-english', 
      'academic-english',
      'travel-english',
      'idioms-and-expressions'
    ];
  }

  /**
   * 分析单词的语言学特征
   */
  analyzeWord(word) {
    return {
      word: word.text,
      phonetic: word.phonetic || this.generatePhonetic(word.text),
      syllables: this.countSyllables(word.text),
      partOfSpeech: word.pos || 'unknown',
      difficultyLevel: this.assessDifficulty(word),
      frequencyRank: this.getFrequencyRank(word.text),
      commonCollocations: this.findCollocations(word.text)
    };
  }

  /**
   * 生成音标（简化版）
   */
  generatePhonetic(word) {
    // 这里会集成真实的音标数据库
    return `/example/${word.toLowerCase()}/`;
  }

  /**
   * 音节计数算法
   */
  countSyllables(word) {
    // 简化的音节计数逻辑
    const vowels = 'aeiouAEIOU';
    let count = 0;
    let prevWasVowel = false;
    
    for (let char of word) {
      if (vowels.includes(char)) {
        if (!prevWasVowel) {
          count++;
        }
        prevWasVowel = true;
      } else {
        prevWasVowel = false;
      }
    }
    
    return Math.max(1, count);
  }

  /**
   * 评估单词难度
   */
  assessDifficulty(word) {
    const length = word.text.length;
    const syllables = this.countSyllables(word.text);
    
    if (length <= 4 && syllables === 1) return 'A1';
    if (length <= 6 && syllables <= 2) return 'A2';
    if (length <= 8 && syllables <= 3) return 'B1';
    if (length <= 10 && syllables <= 4) return 'B2';
    return 'C1';
  }

  /**
   * 获取词频排名
   */
  getFrequencyRank(word) {
    // 这里会集成真实的词频数据库
    return Math.floor(Math.random() * 10000) + 1;
  }

  /**
   * 查找常见搭配
   */
  findCollocations(word) {
    // 这里会集成真实的搭配数据库
    return [`common ${word}`, `${word} example`, `use ${word}`];
  }
}

module.exports = LinguisticData;