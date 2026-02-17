/**
 * Pronunciation Evaluator Service
 * Evaluates user pronunciation accuracy compared to native speaker reference
 */

const { createClient } = require('@deepgram/sdk');
const ffmpeg = require('fluent-ffmpeg');

class PronunciationEvaluator {
  constructor() {
    // Initialize Deepgram client for speech-to-text
    this.deepgram = createClient(process.env.DEEPGRAM_API_KEY);
    
    // Load phonetic dictionary for pronunciation comparison
    this.phoneticDict = this.loadPhoneticDictionary();
  }

  /**
   * Main evaluation function
   * @param {Buffer} audioBuffer - User's recorded audio
   * @param {string} targetText - Expected text to be pronounced
   * @returns {Object} Evaluation results with accuracy score
   */
  async evaluatePronunciation(audioBuffer, targetText) {
    try {
      // Step 1: Convert audio to proper format if needed
      const processedAudio = await this.preprocessAudio(audioBuffer);
      
      // Step 2: Get transcription with phonetic analysis
      const transcription = await this.getPhoneticTranscription(
        processedAudio, 
        targetText
      );
      
      // Step 3: Calculate pronunciation accuracy
      const accuracyScore = this.calculateAccuracy(
        transcription, 
        targetText
      );
      
      // Step 4: Generate detailed feedback
      const feedback = this.generateFeedback(
        transcription, 
        targetText, 
        accuracyScore
      );
      
      return {
        accuracyScore,
        feedback,
        transcription: transcription.text,
        phoneticAnalysis: transcription.phonemes,
        timestamp: new Date().toISOString()
      };
      
    } catch (error) {
      console.error('Pronunciation evaluation error:', error);
      throw new Error('Failed to evaluate pronunciation');
    }
  }

  /**
   * Preprocess audio file (convert format, normalize volume, etc.)
   */
  async preprocessAudio(audioBuffer) {
    return new Promise((resolve, reject) => {
      // Convert to WAV format at 16kHz mono (required by most speech APIs)
      ffmpeg()
        .input(Buffer.concat([audioBuffer]))
        .audioFrequency(16000)
        .audioChannels(1)
        .format('wav')
        .on('end', () => resolve(audioBuffer))
        .on('error', reject)
        .save('/tmp/processed_audio.wav');
    });
  }

  /**
   * Get phonetic transcription using speech recognition API
   */
  async getPhoneticTranscription(audioBuffer, targetText) {
    // Use Deepgram API with phoneme-level analysis
    const response = await this.deepgram.listen.prerecorded.transcribeFile(
      audioBuffer,
      {
        model: 'nova-2',
        language: 'en-US',
        punctuate: true,
        paragraphs: true,
        detect_language: false,
        // Enable phoneme-level analysis
        smart_format: true,
        numerals: true
      }
    );

    return {
      text: response.results.channels[0].alternatives[0].transcript,
      confidence: response.results.channels[0].alternatives[0].confidence,
      // Note: Deepgram doesn't provide phonemes directly
      // We'll need to use a separate phonetic analysis library
      phonemes: this.analyzePhonetics(
        response.results.channels[0].alternatives[0].transcript,
        targetText
      )
    };
  }

  /**
   * Analyze phonetic differences between expected and actual pronunciation
   */
  analyzePhonetics(actualText, expectedText) {
    // This is a simplified version - in production, you'd use
    // a proper phonetic analysis library like CMU Pronouncing Dictionary
    const expectedPhonemes = this.textToPhonemes(expectedText);
    const actualPhonemes = this.textToPhonemes(actualText);
    
    return {
      expected: expectedPhonemes,
      actual: actualPhonemes,
      differences: this.findPhonemeDifferences(expectedPhonemes, actualPhonemes)
    };
  }

  /**
   * Convert text to phonetic representation (simplified)
   */
  textToPhonemes(text) {
    // In a real implementation, this would use a comprehensive
    // phonetic dictionary or IPA conversion library
    const words = text.toLowerCase().split(/\s+/);
    return words.map(word => this.phoneticDict[word] || word);
  }

  /**
   * Calculate pronunciation accuracy score (0-100)
   */
  calculateAccuracy(transcription, targetText) {
    const similarity = this.calculateTextSimilarity(
      transcription.text.toLowerCase(),
      targetText.toLowerCase()
    );
    
    const confidence = transcription.confidence || 0.5;
    
    // Weighted score: 70% text similarity, 30% confidence
    const accuracyScore = Math.round(similarity * 0.7 + confidence * 0.3 * 100);
    
    return Math.min(100, Math.max(0, accuracyScore));
  }

  /**
   * Calculate text similarity using Levenshtein distance
   */
  calculateTextSimilarity(str1, str2) {
    const distance = this.levenshteinDistance(str1, str2);
    const maxLength = Math.max(str1.length, str2.length);
    return maxLength === 0 ? 1 : (maxLength - distance) / maxLength;
  }

  /**
   * Levenshtein distance algorithm
   */
  levenshteinDistance(a, b) {
    if (a.length === 0) return b.length;
    if (b.length === 0) return a.length;

    const matrix = [];
    for (let i = 0; i <= b.length; i++) {
      matrix[i] = [i];
    }
    for (let j = 0; j <= a.length; j++) {
      matrix[0][j] = j;
    }

    for (let i = 1; i <= b.length; i++) {
      for (let j = 1; j <= a.length; j++) {
        if (b.charAt(i - 1) === a.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1
          );
        }
      }
    }
    return matrix[b.length][a.length];
  }

  /**
   * Generate user-friendly feedback based on evaluation results
   */
  generateFeedback(transcription, targetText, accuracyScore) {
    if (accuracyScore >= 90) {
      return {
        message: "Excellent pronunciation! 🎉",
        level: "excellent",
        tips: []
      };
    } else if (accuracyScore >= 70) {
      return {
        message: "Good job! Keep practicing to improve further.",
        level: "good",
        tips: ["Focus on the words you missed", "Try speaking more slowly"]
      };
    } else if (accuracyScore >= 50) {
      return {
        message: "You're on the right track! Practice these specific areas:",
        level: "fair",
        tips: ["Work on your pronunciation of difficult sounds", "Listen to native speakers more often"]
      };
    } else {
      return {
        message: "Keep practicing! Everyone starts somewhere.",
        level: "needs_improvement",
        tips: ["Start with simpler words", "Practice daily for better results", "Don't be afraid to make mistakes"]
      };
    }
  }

  /**
   * Load phonetic dictionary (simplified version)
   */
  loadPhoneticDictionary() {
    // In production, load from a comprehensive phonetic dictionary
    return {
      'hello': 'hə-loʊ',
      'world': 'wɜːrld',
      'english': 'ˈɪŋ-glɪʃ',
      'practice': 'ˈpræk-tɪs',
      'pronunciation': 'prəˌnʌn.siˈeɪ.ʃən'
      // ... many more entries
    };
  }

  /**
   * Find differences between expected and actual phonemes
   */
  findPhonemeDifferences(expected, actual) {
    // Simplified difference detection
    const differences = [];
    // Implementation would compare phoneme sequences
    return differences;
  }
}

module.exports = PronunciationEvaluator;