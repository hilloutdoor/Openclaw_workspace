const { evaluatePronunciation } = require('../ai-speech/pronunciation-evaluator');

describe('Pronunciation Evaluation', () => {
  test('should evaluate pronunciation accuracy', async () => {
    const userAudio = 'path/to/user/audio.wav';
    const referenceText = 'Hello world';
    
    const result = await evaluatePronunciation(userAudio, referenceText);
    
    expect(result).toHaveProperty('accuracy');
    expect(result).toHaveProperty('fluency');
    expect(result).toHaveProperty('completeness');
    expect(result.accuracy).toBeGreaterThanOrEqual(0);
    expect(result.accuracy).toBeLessThanOrEqual(100);
  });

  test('should provide detailed feedback', async () => {
    const userAudio = 'path/to/user/audio.wav';
    const referenceText = 'Beautiful day';
    
    const result = await evaluatePronunciation(userAudio, referenceText);
    
    expect(result).toHaveProperty('feedback');
    expect(typeof result.feedback).toBe('string');
    expect(result.feedback.length).toBeGreaterThan(0);
  });
});