// English Learning App - Demo Version
// Simple HTML/CSS/JS demo for quick demonstration

const words = [
  { word: "hello", phonetic: "/həˈloʊ/", meaning: "你好", example: "Hello, how are you?" },
  { word: "world", phonetic: "/wɜːrld/", meaning: "世界", example: "Hello world!" },
  { word: "practice", phonetic: "/ˈpræktɪs/", meaning: "练习", example: "Practice makes perfect." },
  { word: "pronunciation", phonetic: "/prəˌnʌnsiˈeɪʃn/", meaning: "发音", example: "Good pronunciation is important." }
];

let currentWordIndex = 0;
let userScore = 0;

function showWord() {
  const word = words[currentWordIndex];
  document.getElementById('word').textContent = word.word;
  document.getElementById('phonetic').textContent = word.phonetic;
  document.getElementById('meaning').textContent = word.meaning;
  document.getElementById('example').textContent = word.example;
}

function nextWord() {
  currentWordIndex = (currentWordIndex + 1) % words.length;
  showWord();
  resetPronunciationResult();
}

function prevWord() {
  currentWordIndex = (currentWordIndex - 1 + words.length) % words.length;
  showWord();
  resetPronunciationResult();
}

function simulatePronunciationCheck() {
  // Simulate AI pronunciation evaluation
  const accuracy = Math.floor(Math.random() * 40) + 60; // 60-100% accuracy
  const feedback = accuracy >= 85 ? "Excellent!" : 
                  accuracy >= 70 ? "Good!" : 
                  accuracy >= 60 ? "Needs practice" : "Try again";
  
  document.getElementById('accuracy-score').textContent = `${accuracy}%`;
  document.getElementById('feedback').textContent = feedback;
  
  if (accuracy >= 70) {
    userScore += 10;
    document.getElementById('user-score').textContent = userScore;
  }
}

function resetPronunciationResult() {
  document.getElementById('accuracy-score').textContent = "--%";
  document.getElementById('feedback').textContent = "";
}

function startRecording() {
  document.getElementById('record-btn').disabled = true;
  document.getElementById('record-status').textContent = "Recording...";
  
  // Simulate recording delay
  setTimeout(() => {
    document.getElementById('record-status').textContent = "Processing...";
    setTimeout(() => {
      simulatePronunciationCheck();
      document.getElementById('record-btn').disabled = false;
      document.getElementById('record-status').textContent = "";
    }, 1000);
  }, 2000);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  showWord();
  document.getElementById('user-score').textContent = userScore;
});