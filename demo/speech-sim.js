// Simulated Speech Processing Module for Demo
// This provides mock functionality for the English learning app demo

class SpeechSimulator {
  constructor() {
    // Sample English words with phonetic transcriptions
    this.wordDatabase = {
      'hello': { 
        phonetic: '/həˈloʊ/', 
        difficulty: 1,
        examples: ['Hello, how are you?', 'Say hello to your friend.']
      },
      'world': { 
        phonetic: '/wɜːrld/', 
        difficulty: 2,
        examples: ['Hello world!', 'The world is beautiful.']
      },
      'english': { 
        phonetic: '/ˈɪŋɡlɪʃ/', 
        difficulty: 3,
        examples: ['I am learning English.', 'English is a global language.']
      },
      'practice': { 
        phonetic: '/ˈpræktɪs/', 
        difficulty: 4,
        examples: ['Practice makes perfect.', 'Daily practice is important.']
      },
      'pronunciation': { 
        phonetic: '/prəˌnʌnsiˈeɪʃn/', 
        difficulty: 5,
        examples: ['Good pronunciation is key.', 'Focus on pronunciation.']
      }
    };
  }

  // Simulate speech recognition
  async recognizeSpeech(audioData) {
    console.log('Processing speech input...');
    // In real app, this would call Whisper API
    // For demo, we'll simulate with random word selection
    const words = Object.keys(this.wordDatabase);
    const randomWord = words[Math.floor(Math.random() * words.length)];
    return {
      text: randomWord,
      confidence: Math.random() * 0.3 + 0.7, // 70-100% confidence
      timestamp: new Date().toISOString()
    };
  }

  // Simulate pronunciation evaluation
  evaluatePronunciation(userWord, targetWord) {
    // Simple scoring based on word matching and some randomness
    const isCorrect = userWord.toLowerCase() === targetWord.toLowerCase();
    let score;
    
    if (isCorrect) {
      // Add some variation even for correct words
      score = Math.floor(Math.random() * 20) + 80; // 80-100
    } else {
      // Partial credit for similar words or partial matches
      const similarity = this.calculateSimilarity(userWord, targetWord);
      score = Math.floor(similarity * 60) + 20; // 20-80 based on similarity
    }

    // Ensure score is between 0-100
    score = Math.max(0, Math.min(100, score));

    // Determine feedback level
    let feedback;
    if (score >= 90) {
      feedback = "Excellent! Perfect pronunciation!";
    } else if (score >= 80) {
      feedback = "Great job! Very good pronunciation.";
    } else if (score >= 70) {
      feedback = "Good! Keep practicing.";
    } else if (score >= 60) {
      feedback = "Not bad, but needs improvement.";
    } else {
      feedback = "Needs more practice. Try again!";
    }

    return {
      word: targetWord,
      userInput: userWord,
      score: score,
      feedback: feedback,
      phonetic: this.wordDatabase[targetWord]?.phonetic || '',
      examples: this.wordDatabase[targetWord]?.examples || []
    };
  }

  // Simple string similarity calculation
  calculateSimilarity(str1, str2) {
    if (!str1 || !str2) return 0;
    
    const len1 = str1.length;
    const len2 = str2.length;
    const maxLength = Math.max(len1, len2);
    
    // Count matching characters
    let matches = 0;
    const minLen = Math.min(len1, len2);
    for (let i = 0; i < minLen; i++) {
      if (str1[i].toLowerCase() === str2[i].toLowerCase()) {
        matches++;
      }
    }
    
    return matches / maxLength;
  }

  // Get random word for practice
  getRandomWord() {
    const words = Object.keys(this.wordDatabase);
    const randomWord = words[Math.floor(Math.random() * words.length)];
    return {
      word: randomWord,
      ...this.wordDatabase[randomWord]
    };
  }

  // Get word by name
  getWord(word) {
    return this.wordDatabase[word.toLowerCase()] || null;
  }
}

module.exports = SpeechSimulator;