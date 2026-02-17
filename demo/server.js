const express = require('express');
const cors = require('cors');
const app = express();
const port = 3001;

// Enable CORS for frontend
app.use(cors());
app.use(express.json());

// Sample word data
const sampleWords = [
  {
    id: 1,
    word: "hello",
    pronunciation: "/həˈloʊ/",
    definition: "used as a greeting or to begin a conversation",
    example: "Hello, how are you?",
    difficulty: "beginner"
  },
  {
    id: 2,
    word: "world",
    pronunciation: "/wɜːrld/",
    definition: "the earth and all the people, places, and things on it",
    example: "Hello world!",
    difficulty: "beginner"
  },
  {
    id: 3,
    word: "pronunciation",
    pronunciation: "/prəˌnʌn.siˈeɪ.ʃən/",
    definition: "the way in which a word or language is spoken",
    example: "Your pronunciation is very good!",
    difficulty: "advanced"
  }
];

// Mock user data
let users = {
  demo: {
    id: 'demo',
    name: 'Demo User',
    progress: {},
    learningHistory: []
  }
};

// Routes
app.get('/api/words/:difficulty', (req, res) => {
  const { difficulty } = req.params;
  const words = sampleWords.filter(word => 
    difficulty === 'all' || word.difficulty === difficulty
  );
  res.json(words);
});

app.post('/api/evaluate-pronunciation', (req, res) => {
  // Mock pronunciation evaluation
  // In real app, this would call AI speech processing
  const { word, audioData } = req.body;
  
  // Simulate accuracy score (70-95% range)
  const accuracy = Math.floor(Math.random() * 25) + 70;
  
  res.json({
    word: word,
    accuracy: accuracy,
    feedback: accuracy >= 85 ? "Excellent!" : 
             accuracy >= 75 ? "Good job!" : "Keep practicing!",
    suggestions: ["Try to emphasize the first syllable", "Practice slowly"]
  });
});

app.post('/api/chat', (req, res) => {
  // Mock AI chat response
  const { message } = req.body;
  
  // Simple responses based on message content
  let response = "That's interesting! Can you tell me more?";
  
  if (message.toLowerCase().includes('hello')) {
    response = "Hello! How can I help you with your English learning today?";
  } else if (message.toLowerCase().includes('word')) {
    response = "I can help you learn new words! Would you like to practice some vocabulary?";
  } else if (message.toLowerCase().includes('pronunciation')) {
    response = "Pronunciation practice is great! Try saying a word and I'll give you feedback.";
  }
  
  res.json({ response: response });
});

app.listen(port, () => {
  console.log(`Demo server running at http://localhost:${port}`);
});