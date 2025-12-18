const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

const PORT = process.env.PORT || 3000;

// Serve static files
app.use(express.static('public'));

// Store game state
const gameState = {
  ornaments: [],
  totalOrnamentsNeeded: 20,
  isComplete: false,
  players: 0
};

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('Player connected:', socket.id);
  gameState.players++;

  // Send current game state to new player
  socket.emit('gameState', gameState);

  // Broadcast player count to all
  io.emit('playerCount', gameState.players);

  // Handle ornament placement
  socket.on('placeOrnament', (ornament) => {
    // Add ornament to game state
    gameState.ornaments.push({
      id: Date.now() + Math.random(),
      position: ornament.position,
      color: ornament.color,
      playerId: socket.id,
      timestamp: Date.now()
    });

    // Check if tree is complete
    if (gameState.ornaments.length >= gameState.totalOrnamentsNeeded && !gameState.isComplete) {
      gameState.isComplete = true;
      io.emit('treeComplete');
    }

    // Broadcast new ornament to all players
    io.emit('newOrnament', gameState.ornaments[gameState.ornaments.length - 1]);
  });

  // Handle reset game
  socket.on('resetGame', () => {
    gameState.ornaments = [];
    gameState.isComplete = false;
    io.emit('gameReset');
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    console.log('Player disconnected:', socket.id);
    gameState.players--;
    io.emit('playerCount', gameState.players);
  });
});

http.listen(PORT, () => {
  console.log(`🎄 AR Christmas Game server running on port ${PORT}`);
  console.log(`📱 Open http://localhost:${PORT} on mobile devices`);
});
