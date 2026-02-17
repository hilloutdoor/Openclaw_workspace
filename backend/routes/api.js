const express = require('express');
const router = express.Router();
const WordController = require('../controllers/WordController');
const PhraseController = require('../controllers/PhraseController');
const SpeechController = require('../controllers/SpeechController');
const UserController = require('../controllers/UserController');

// User routes
router.post('/users/register', UserController.register);
router.post('/users/login', UserController.login);
router.get('/users/:id/progress', UserController.getProgress);

// Word routes
router.get('/words', WordController.getAllWords);
router.get('/words/:id', WordController.getWordById);
router.post('/words/practice', WordController.practiceWord);

// Phrase routes  
router.get('/phrases', PhraseController.getAllPhrases);
router.get('/phrases/:id', PhraseController.getPhraseById);
router.post('/phrases/practice', PhraseController.practicePhrase);

// Speech/AI routes
router.post('/speech/evaluate', SpeechController.evaluatePronunciation);
router.post('/speech/dialogue', SpeechController.aiDialogue);
router.get('/speech/word-audio/:word', SpeechController.getWordAudio);

module.exports = router;