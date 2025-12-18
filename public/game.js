// Game state
let socket;
let gameState = {
  ornaments: [],
  totalOrnamentsNeeded: 20,
  isComplete: false,
  players: 0
};

// Ornament colors
const ornamentColors = [
  '#FF0000', '#00FF00', '#0000FF', '#FFD700',
  '#FF69B4', '#9370DB', '#FF4500', '#00CED1',
  '#FF1493', '#32CD32', '#FF6347', '#4169E1'
];

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  initializeSocket();
  setupEventListeners();
  initializeAR();
});

// Initialize Socket.io connection
function initializeSocket() {
  socket = io();

  // Receive initial game state
  socket.on('gameState', (state) => {
    gameState = state;
    updateUI();
    // Load existing ornaments
    state.ornaments.forEach(ornament => {
      createOrnament(ornament);
    });
  });

  // Handle new ornament from other players
  socket.on('newOrnament', (ornament) => {
    if (!ornamentExists(ornament.id)) {
      gameState.ornaments.push(ornament);
      createOrnament(ornament);
      updateUI();
      playSound('place');
    }
  });

  // Handle player count updates
  socket.on('playerCount', (count) => {
    gameState.players = count;
    updateUI();
  });

  // Handle tree completion
  socket.on('treeComplete', () => {
    gameState.isComplete = true;
    celebrateCompletion();
  });

  // Handle game reset
  socket.on('gameReset', () => {
    gameState.ornaments = [];
    gameState.isComplete = false;
    clearOrnaments();
    updateUI();
    hideCompletionMessage();
  });

  socket.on('connect', () => {
    console.log('Connected to game server');
  });

  socket.on('disconnect', () => {
    console.log('Disconnected from game server');
  });
}

// Setup UI event listeners
function setupEventListeners() {
  const placeBtn = document.getElementById('place-ornament-btn');
  const resetBtn = document.getElementById('reset-btn');

  placeBtn.addEventListener('click', placeOrnament);
  resetBtn.addEventListener('click', resetGame);

  // Hide instructions after first interaction
  let firstInteraction = true;
  placeBtn.addEventListener('click', () => {
    if (firstInteraction) {
      const instructions = document.getElementById('instructions');
      setTimeout(() => {
        instructions.style.display = 'none';
      }, 1000);
      firstInteraction = false;
    }
  });
}

// Initialize AR components
function initializeAR() {
  const scene = document.querySelector('a-scene');

  // Wait for scene to load
  scene.addEventListener('loaded', () => {
    console.log('AR Scene loaded');
  });
}

// Place a new ornament
function placeOrnament() {
  if (gameState.isComplete) return;

  // Random position on the tree
  const position = getRandomTreePosition();
  const color = ornamentColors[Math.floor(Math.random() * ornamentColors.length)];

  const ornament = {
    position: position,
    color: color
  };

  // Send to server
  socket.emit('placeOrnament', ornament);

  // Haptic feedback if available
  if (navigator.vibrate) {
    navigator.vibrate(50);
  }
}

// Get random position on the tree
function getRandomTreePosition() {
  // Tree is positioned at (0, 0, -3) with height from 0.5 to 3.5
  const y = 0.8 + Math.random() * 2.2; // Random height on tree
  const angle = Math.random() * Math.PI * 2; // Random angle around tree
  const radius = 0.4 + Math.random() * 0.5; // Random distance from center

  return {
    x: Math.cos(angle) * radius,
    y: y,
    z: -3 + Math.sin(angle) * radius
  };
}

// Create ornament entity in the scene
function createOrnament(ornament) {
  const scene = document.querySelector('a-scene');
  const ornamentsContainer = document.getElementById('ornaments-container');

  const ornamentEl = document.createElement('a-sphere');
  ornamentEl.setAttribute('id', `ornament-${ornament.id}`);
  ornamentEl.setAttribute('color', ornament.color);
  ornamentEl.setAttribute('radius', '0.08');
  ornamentEl.setAttribute('position', `${ornament.position.x} ${ornament.position.y} ${ornament.position.z}`);
  ornamentEl.setAttribute('metalness', '0.8');
  ornamentEl.setAttribute('roughness', '0.2');

  // Add animation
  ornamentEl.setAttribute('animation',
    'property: scale; from: 0 0 0; to: 1 1 1; dur: 500; easing: easeOutElastic');

  // Add sparkle animation
  ornamentEl.setAttribute('animation__rotation',
    'property: rotation; to: 0 360 0; loop: true; dur: 8000; easing: linear');

  ornamentsContainer.appendChild(ornamentEl);
}

// Check if ornament already exists
function ornamentExists(id) {
  return document.getElementById(`ornament-${id}`) !== null;
}

// Clear all ornaments
function clearOrnaments() {
  const ornamentsContainer = document.getElementById('ornaments-container');
  while (ornamentsContainer.firstChild) {
    ornamentsContainer.removeChild(ornamentsContainer.firstChild);
  }

  // Hide star
  const star = document.getElementById('tree-star');
  star.setAttribute('visible', 'false');
}

// Update UI elements
function updateUI() {
  document.getElementById('player-count').textContent = `👥 Players: ${gameState.players}`;
  document.getElementById('ornament-count').textContent =
    `🎁 Ornaments: ${gameState.ornaments.length}/${gameState.totalOrnamentsNeeded}`;
}

// Celebrate tree completion
function celebrateCompletion() {
  console.log('Tree complete! 🎉');

  // Show star on top
  const star = document.getElementById('tree-star');
  star.setAttribute('visible', 'true');
  star.setAttribute('animation__scale',
    'property: scale; from: 0 0 0; to: 1 1 1; dur: 1000; easing: easeOutElastic');

  // Add lights to tree (change tree color to show lights)
  const treeCones = document.querySelectorAll('a-cone');
  treeCones.forEach((cone, index) => {
    setTimeout(() => {
      cone.setAttribute('animation__glow',
        'property: color; from: #0F5F0F; to: #FFD700; dir: alternate; loop: true; dur: 1000');
    }, index * 200);
  });

  // Show completion message
  const completionMessage = document.getElementById('completion-message');
  completionMessage.classList.remove('hidden');

  // Hide place button
  document.getElementById('place-ornament-btn').style.display = 'none';

  // Play celebration sound
  playSound('complete');

  // Vibrate
  if (navigator.vibrate) {
    navigator.vibrate([200, 100, 200, 100, 200]);
  }

  // Confetti effect (using emojis)
  createConfetti();
}

// Hide completion message
function hideCompletionMessage() {
  document.getElementById('completion-message').classList.add('hidden');
  document.getElementById('place-ornament-btn').style.display = 'block';
}

// Create confetti effect
function createConfetti() {
  const emojis = ['❄️', '⭐', '🎄', '🎁', '✨'];
  const overlay = document.getElementById('ui-overlay');

  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      const confetti = document.createElement('div');
      confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      confetti.style.position = 'fixed';
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.top = '-50px';
      confetti.style.fontSize = '30px';
      confetti.style.pointerEvents = 'none';
      confetti.style.transition = 'all 3s ease-out';
      confetti.style.zIndex = '9999';

      overlay.appendChild(confetti);

      setTimeout(() => {
        confetti.style.top = '100vh';
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        confetti.style.opacity = '0';
      }, 50);

      setTimeout(() => {
        confetti.remove();
      }, 3050);
    }, i * 100);
  }
}

// Reset game
function resetGame() {
  socket.emit('resetGame');
}

// Play sound (placeholder - you can add actual audio files)
function playSound(type) {
  // Create audio context for simple beeps
  if (typeof AudioContext !== 'undefined' || typeof webkitAudioContext !== 'undefined') {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const audioCtx = new AudioContext();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    if (type === 'place') {
      oscillator.frequency.value = 800;
      gainNode.gain.value = 0.1;
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.1);
    } else if (type === 'complete') {
      // Play a celebratory chord
      [523.25, 659.25, 783.99].forEach((freq, index) => {
        setTimeout(() => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.frequency.value = freq;
          gain.gain.value = 0.1;
          osc.start();
          osc.stop(audioCtx.currentTime + 0.5);
        }, index * 100);
      });
    }
  }
}

// Debug helpers
window.debugGame = () => {
  console.log('Game State:', gameState);
  console.log('Socket connected:', socket.connected);
};
