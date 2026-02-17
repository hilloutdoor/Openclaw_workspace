#!/bin/bash
echo "🚀 Starting English Learning App Demo..."
echo "========================================"

# Install dependencies
echo "📦 Installing dependencies..."
npm install express cors body-parser

# Start the server in background
echo "📡 Starting backend server..."
node server.js &
SERVER_PID=$!

# Wait a moment for server to start
sleep 3

echo "✅ Demo server is running on http://localhost:3000"
echo ""
echo "📱 Demo Features Available:"
echo "   • Word learning cards"
echo "   • AI conversation simulation"  
echo "   • Pronunciation assessment (simulated)"
echo "   • Spaced repetition tracking"
echo ""
echo "📋 To test the demo:"
echo "   1. Open http://localhost:3000 in your browser"
echo "   2. Click on words to hear pronunciation"
echo "   3. Use microphone button for speech practice"
echo "   4. See pronunciation feedback"
echo ""
echo "💡 Note: This is a functional demo with simulated AI features."
echo "   Full AI integration will be implemented in final version."
echo ""
echo "Server PID: $SERVER_PID"
echo ""
echo "Press Ctrl+C to stop the demo server."

# Keep the script running
wait $SERVER_PID