# 🎄 Deck the Tree Together - AR Christmas Game

A collaborative augmented reality Christmas game designed for conference room participants. Work together using your mobile phones to decorate a virtual Christmas tree!

## 🎮 Game Overview

**Deck the Tree Together** is a web-based AR experience where multiple players in the same conference room collaborate to decorate a shared Christmas tree. Each player can place ornaments on the tree, and all actions are synchronized in real-time across all devices. When the team places enough ornaments, the tree lights up with a festive celebration! 🎉

### Key Features

- 🌐 **Web-based AR** - No app installation required, runs in mobile browsers
- 👥 **Collaborative** - All players work together toward a common goal
- 🔄 **Real-time sync** - See ornaments placed by other players instantly
- 🎨 **Colorful ornaments** - 12 different ornament colors
- ⭐ **Victory celebration** - Tree lights up with star and effects when complete
- 📱 **Mobile-friendly** - Optimized for smartphones and tablets

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Mobile devices with camera access
- Modern web browsers (Chrome, Safari, Firefox)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd xmas25
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Access the game**
   - The server runs on `http://localhost:3000`
   - On the same WiFi network, access via your computer's IP address
   - Example: `http://192.168.1.100:3000`

### Finding Your IP Address

**macOS/Linux:**
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```

**Windows:**
```bash
ipconfig
```

Look for your local IP address (usually starts with 192.168.x.x or 10.x.x.x)

## 📱 How to Play

### For the Game Host

1. Start the server on your computer
2. Find your computer's local IP address
3. Share the URL with participants: `http://YOUR-IP:3000`
4. Optionally, create a QR code for easy access

### For Players

1. **Join the game**
   - Open the shared URL on your mobile device
   - Allow camera access when prompted

2. **Place ornaments**
   - Point your camera toward a flat surface (floor or table)
   - Tap the "🎁 Tap to Place Ornament" button
   - Watch as your ornament appears on the shared tree!

3. **Work together**
   - See ornaments placed by other players in real-time
   - Goal: Place 20 ornaments together as a team

4. **Celebrate!**
   - When all 20 ornaments are placed, the tree lights up
   - A golden star appears on top
   - Confetti animation celebrates your teamwork! 🎊

## 🛠️ Technical Details

### Tech Stack

- **Frontend:**
  - [A-Frame](https://aframe.io/) - Web framework for building 3D/AR experiences
  - [AR.js](https://ar-js-org.github.io/AR.js-Docs/) - Augmented reality for the web
  - Vanilla JavaScript - Game logic and UI
  - Socket.io Client - Real-time communication

- **Backend:**
  - Node.js - Server runtime
  - Express - Web server framework
  - Socket.io - WebSocket server for real-time sync

### Architecture

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Player 1  │     │   Player 2  │     │   Player N  │
│   (Mobile)  │     │   (Mobile)  │     │   (Mobile)  │
└──────┬──────┘     └──────┬──────┘     └──────┬──────┘
       │                   │                   │
       └───────────────────┼───────────────────┘
                           │
                    WebSocket (Socket.io)
                           │
                    ┌──────▼──────┐
                    │   Server    │
                    │   (Node.js) │
                    └─────────────┘
                           │
                    ┌──────▼──────┐
                    │ Game State  │
                    │  - Ornaments│
                    │  - Players  │
                    └─────────────┘
```

### File Structure

```
xmas25/
├── server.js              # Express + Socket.io server
├── package.json           # Dependencies and scripts
├── README.md             # This file
├── .gitignore            # Git ignore rules
└── public/               # Static files served to clients
    ├── index.html        # Main AR game page
    ├── styles.css        # UI styling
    └── game.js           # Game logic and Socket.io client
```

## 🎯 Game Mechanics

### Ornament Placement

- Each tap creates a new ornament at a random position on the tree
- Ornaments are randomly colored from a palette of 12 colors
- Position algorithm ensures ornaments appear around the tree surface
- Smooth animations for ornament appearance

### Real-time Synchronization

- All ornament placements are broadcast to connected players
- New players receive the current game state when joining
- Player count updates in real-time
- Game completion triggers celebration on all devices simultaneously

### Victory Conditions

- Goal: Place 20 ornaments as a team
- When achieved:
  - Golden star appears on tree top
  - Tree lights pulse with golden glow
  - Confetti animation on all screens
  - Haptic feedback (vibration) on mobile devices
  - Victory message displayed

## 🎨 Customization

### Adjust Ornament Target

Edit `server.js` line 11:
```javascript
totalOrnamentsNeeded: 20,  // Change this number
```

Also update `public/game.js` line 5 to match.

### Change Ornament Colors

Edit `public/game.js` lines 10-13:
```javascript
const ornamentColors = [
  '#FF0000',  // Add or modify colors
  // ... more colors
];
```

### Modify Tree Appearance

Edit `public/index.html` starting at line 70 to change tree geometry and colors.

## 🐛 Troubleshooting

### Camera Not Working

- Ensure you granted camera permissions
- Try HTTPS (required for camera access in some browsers)
- Check if another app is using the camera

### AR Not Displaying

- Point camera at a well-lit flat surface
- Try moving closer or farther from the surface
- Ensure device supports WebGL and WebRTC

### Not Syncing Between Players

- Verify all devices are on the same network
- Check if server is running (`npm start`)
- Look for firewall blocking port 3000
- Check browser console for errors (F12 or Inspect)

### HTTPS Setup (Optional)

For better camera access and security:

1. Generate self-signed certificate:
   ```bash
   openssl req -nodes -new -x509 -keyout server.key -out server.cert
   ```

2. Update `server.js` to use HTTPS:
   ```javascript
   const https = require('https');
   const fs = require('fs');

   const options = {
     key: fs.readFileSync('server.key'),
     cert: fs.readFileSync('server.cert')
   };

   const server = https.createServer(options, app);
   ```

## 🚀 Deployment Options

### Local Network (Recommended for Conference Rooms)

1. Connect all devices to same WiFi
2. Run server on laptop/computer
3. Share local IP address
4. Players access via mobile browsers

### Cloud Deployment

Deploy to platforms like:
- **Heroku**: `git push heroku main`
- **Railway**: Connect GitHub repo
- **DigitalOcean**: Deploy as Node.js app
- **Vercel/Netlify**: Requires WebSocket support

**Note:** Ensure your platform supports WebSockets for Socket.io

## 📊 Browser Compatibility

| Browser | Mobile | Desktop | AR Support |
|---------|--------|---------|------------|
| Chrome  | ✅ Yes | ✅ Yes  | ✅ Full    |
| Safari  | ✅ Yes | ⚠️ Limited | ⚠️ Partial |
| Firefox | ✅ Yes | ✅ Yes  | ✅ Full    |
| Edge    | ✅ Yes | ✅ Yes  | ✅ Full    |

**Best experience:** Chrome on Android, Safari on iOS

## 🎄 Tips for Best Experience

1. **Room Setup**
   - Ensure good lighting in the conference room
   - Have a clear space where players can move around
   - Larger room = better AR tracking

2. **Player Onboarding**
   - Show a demo first
   - Explain camera permissions clearly
   - Start with a small test group

3. **Engagement**
   - Set a timer for added challenge
   - Announce ornament milestones (10, 15, 18...)
   - Celebrate together when tree completes!

4. **Technical**
   - Test WiFi strength beforehand
   - Have backup hotspot ready
   - Keep server computer plugged in

## 🤝 Contributing

Feel free to fork and enhance! Ideas for improvements:
- Multiple tree designs
- Different game modes (race mode, challenge mode)
- Sound effects and background music
- Custom ornament shapes
- Leaderboard system
- AR marker-based tracking for better stability

## 📝 License

MIT License - feel free to use for your events!

## 🎅 Credits

Built with love for creating collaborative Christmas experiences! 🎄

Special thanks to:
- [A-Frame](https://aframe.io/) community
- [AR.js](https://ar-js-org.github.io/AR.js-Docs/) project
- [Socket.io](https://socket.io/) team

---

**Merry Christmas and Happy Coding! 🎄✨**
