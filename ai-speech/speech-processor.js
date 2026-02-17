/**
 * AI Speech Processing Module for English Learning App
 * Handles speech recognition, pronunciation assessment, and TTS
 */

const { createClient } = require('@deepgram/sdk');

class SpeechProcessor {
  constructor() {
    // Initialize Deepgram client for speech recognition
    this.deepgram = createClient(process.env.DEEPGRAM_API_KEY);
    
    // Pronunciation assessment thresholds
    this.pronunciationThresholds = {
      excellent: 0.9,
      good: 0.7,
      fair: 0.5,
      needsPractice: 0.3
    };
  }

  /**
   * Process user's speech and provide pronunciation feedback
   * @param {Buffer} audioBuffer - Audio data from user
   * @param {string} referenceText - Expected text for pronunciation
   * @returns {Object} Pronunciation assessment results
   */
  async assessPronunciation(audioBuffer, referenceText) {
    try {
      // Step 1: Speech-to-Text with Deepgram
      const transcription = await this.transcribeAudio(audioBuffer);
      
      // Step 2: Calculate pronunciation accuracy
      const accuracyScore = this.calculatePronunciationAccuracy(
        transcription.text,
        referenceText
      );
      
      // Step 3: Generate feedback based on score
      const feedback = this.generatePronunciationFeedback(accuracyScore);
      
      return {
        transcription: transcription.text,
        confidence: transcription.confidence,
        accuracyScore: accuracyScore,
        feedback: feedback,
        level: this.getPronunciationLevel(accuracyScore)
      };
    } catch (error) {
      console.error('Error in pronunciation assessment:', error);
      throw new Error('Failed to process pronunciation');
    }
  }

  /**
   * Transcribe audio using Deepgram API
   */
  async transcribeAudio(audioBuffer) {
    const response = await this.deepgram.listen.prerecorded.transcribeFile(
      audioBuffer,
      {
        model: 'nova-2',
        language: 'en-US',
        punctuate: true,
        smart_format: true
      }
    );
    
    return {
      text: response.results.channels[0].alternatives[0].transcript,
      confidence: response.results.channels[0].alternatives[0].confidence
    };
  }

  /**
   * Calculate pronunciation accuracy using phonetic similarity
   */
  calculatePronunciationAccuracy(transcribedText, referenceText) {
    // Simple character-level similarity for now
    // In production, this would use phonetic analysis (like CMU Pronouncing Dictionary)
    const similarity = this.stringSimilarity(transcribedText.toLowerCase(), referenceText.toLowerCase());
    
    // Adjust score based on confidence and similarity
    return Math.min(similarity, 1.0);
  }

  /**
   * String similarity calculation (Jaro-Winkler distance)
   */
  stringSimilarity(str1, str2) {
    if (str1 === str2) return 1.0;
    if (str1.length === 0 || str2.length === 0) return 0.0;

    const matchWindow = Math.floor(Math.max(str1.length, str2.length) / 2) - 1;
    let matches1 = new Array(str1.length).fill(false);
    let matches2 = new Array(str2.length).fill(false);
    let matches = 0;

    // Find matches
    for (let i = 0; i < str1.length; i++) {
      const start = Math.max(0, i - matchWindow);
      const end = Math.min(i + matchWindow + 1, str2.length);
      
      for (let j = start; j < end; j++) {
        if (matches2[j] || str1[i] !== str2[j]) continue;
        matches1[i] = matches2[j] = true;
        matches++;
        break;
      }
    }

    if (matches === 0) return 0.0;

    // Count transpositions
    let transpositions = 0;
    let k = 0;
    for (let i = 0; i < str1.length; i++) {
      if (!matches1[i]) continue;
      while (!matches2[k]) k++;
      if (str1[i] !== str2[k]) transpositions++;
      k++;
    }

    const jaro = (matches / str1.length + matches / str2.length + 
                 (matches - transpositions / 2) / matches) / 3;
    
    // Jaro-Winkler adjustment
    let prefix = 0;
    for (let i = 0; i < Math.min(4, Math.min(str1.length, str2.length)); i++) {
      if (str1[i] === str2[i]) prefix++;
      else break;
    }

    return jaro + prefix * 0.1 * (1 - jaro);
  }

  /**
   * Generate user-friendly pronunciation feedback
   */
  generatePronunciationFeedback(score) {
    if (score >= this.pronunciationThresholds.excellent) {
      return "Excellent pronunciation! 🎉";
    } else if (score >= this.pronunciationThresholds.good) {
      return "Good job! Keep practicing to improve further.";
    } else if (score >= this.pronunciationThresholds.fair) {
      return "Not bad! Try focusing on the stressed syllables.";
    } else {
      return "Keep practicing! Listen to the correct pronunciation and try again.";
    }
  }

  /**
   * Get pronunciation level based on score
   */
  getPronunciationLevel(score) {
    if (score >= this.pronunciationThresholds.excellent) return "excellent";
    if (score >= this.pronunciationThresholds.good) return "good";
    if (score >= this.pronunciationThresholds.fair) return "fair";
    return "needs-practice";
  }

  /**
   * Text-to-Speech for correct pronunciation demonstration
   */
  async textToSpeech(text) {
    // This would integrate with a TTS service like AWS Polly or Google Cloud TTS
    // For now, returning a placeholder
    return {
      audioUrl: `/api/tts?text=${encodeURIComponent(text)}`,
      text: text
    };
  }
}

module.exports = SpeechProcessor;