/**
 * Spaced Repetition Algorithm for English Learning App
 * Based on SM-2 algorithm with custom optimizations
 */

class SpacedRepetitionAlgorithm {
  constructor() {
    this.initialEaseFactor = 2.5;
    this.minEaseFactor = 1.3;
    this.maxInterval = 365; // days
  }

  /**
   * Calculate next review interval based on user performance
   * @param {Object} card - Flashcard with current state
   * @param {number} quality - User rating (0-5 scale)
   * @returns {Object} Updated card state
   */
  calculateNextInterval(card, quality) {
    const { interval, repetition, easeFactor } = card;
    
    if (quality < 3) {
      // Failed to recall - reset repetition count
      return {
        ...card,
        interval: 1,
        repetition: 0,
        easeFactor: Math.max(this.minEaseFactor, easeFactor - 0.2)
      };
    }

    let newInterval, newRepetition;

    if (repetition === 0) {
      // First successful recall
      newInterval = 1;
      newRepetition = 1;
    } else if (repetition === 1) {
      // Second successful recall
      newInterval = 6;
      newRepetition = 2;
    } else {
      // Subsequent recalls
      newInterval = Math.round(interval * easeFactor);
      newRepetition = repetition + 1;
    }

    // Update ease factor based on quality
    const newEaseFactor = Math.max(
      this.minEaseFactor,
      easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
    );

    // Cap interval at maximum
    newInterval = Math.min(newInterval, this.maxInterval);

    return {
      ...card,
      interval: newInterval,
      repetition: newRepetition,
      easeFactor: newEaseFactor,
      nextReview: this.calculateNextReviewDate(newInterval)
    };
  }

  /**
   * Calculate next review date
   * @param {number} interval - Interval in days
   * @returns {Date} Next review date
   */
  calculateNextReviewDate(interval) {
    const now = new Date();
    now.setDate(now.getDate() + interval);
    return now;
  }

  /**
   * Get daily review queue for user
   * @param {Array} cards - User's flashcards
   * @returns {Array} Cards due for review today
   */
  getDailyReviewQueue(cards) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return cards.filter(card => {
      if (!card.nextReview) return true; // New cards
      const nextReview = new Date(card.nextReview);
      nextReview.setHours(0, 0, 0, 0);
      return nextReview <= today;
    });
  }

  /**
   * Generate personalized learning schedule
   * @param {Array} cards - User's flashcards
   * @param {number} dailyLimit - Maximum cards per day
   * @returns {Object} Daily schedule
   */
  generateLearningSchedule(cards, dailyLimit = 20) {
    const dueCards = this.getDailyReviewQueue(cards);
    const newCards = cards.filter(card => !card.repetition);
    
    // Mix due cards and new cards
    const reviewCards = dueCards.slice(0, Math.floor(dailyLimit * 0.7));
    const learnCards = newCards.slice(0, Math.ceil(dailyLimit * 0.3));
    
    return {
      review: reviewCards,
      learn: learnCards,
      total: reviewCards.length + learnCards.length,
      remainingDue: dueCards.length - reviewCards.length,
      remainingNew: newCards.length - learnCards.length
    };
  }
}

module.exports = SpacedRepetitionAlgorithm;