# English Learning App - Technical Stack

## Frontend (Mobile App)
- **Framework**: React Native
- **State Management**: Redux Toolkit
- **UI Library**: React Native Paper
- **Navigation**: React Navigation
- **Audio Processing**: react-native-sound, react-native-audio-record

## Backend (API Server)
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT + Bcrypt
- **Real-time**: Socket.IO (for live conversation)

## AI & Speech Processing
- **Speech Recognition**: OpenAI Whisper API
- **Text-to-Speech**: Google Cloud Text-to-Speech
- **Pronunciation Analysis**: Custom phonetic comparison algorithm
- **NLP**: spaCy for phrase analysis

## DevOps & Testing
- **Testing**: Jest (unit), Cypress (E2E)
- **CI/CD**: GitHub Actions
- **Containerization**: Docker
- **Monitoring**: Winston logging

## Data Structure
### User Model
- userId, email, password, name, level, progress, settings

### Word Model  
- wordId, word, pronunciation, definition, example, difficulty, category

### Phrase Model
- phraseId, phrase, translation, audioUrl, difficulty, context

### Pronunciation Record
- recordId, userId, word/phraseId, audioFile, accuracyScore, feedback, timestamp