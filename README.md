# Number Guessing Game

A multiplayer web-based number guessing game where players compete to guess the number closest to a secret number.

## Features

- **Simple Login**: Players enter their name to join (no password required)
- **Room System**: Create or join game rooms with unique codes
- **Customizable Games**: Choose number of players (2-5) and entry fee (₹10, ₹20, ₹50, ₹100)
- **Fair Gameplay**: Transparent number generation and winner determination
- **Prize Distribution**: Host gets ₹10 per player, remainder goes to winner
- **Real-time Updates**: Live room status and player tracking
- **Responsive Design**: Works on desktop and mobile devices

## How to Play

1. **Login**: Enter your name on the login screen
2. **Create or Join Room**:
   - **Create**: Select number of players and entry fee
   - **Join**: Enter a room code provided by someone else
3. **Wait for Players**: Host can start game when minimum players join
4. **Submit Guess**: Each player enters a number between 1-100
5. **View Results**: See secret number, all guesses, and winner announcement
6. **Prize Calculation**: 
   - Total Pool = Entry Fee × Number of Players
   - Host Fee = ₹10 × Number of Players  
   - Winner Prize = Total Pool - Host Fee

## Setup Instructions

### Method 1: Direct Browser Opening
1. Navigate to the project folder
2. Double-click `index.html` to open in your default browser

### Method 2: Local Server (Recommended)
Using Python:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Using Node.js:
```bash
npx serve .
```

Then open `http://localhost:8000` in your browser

## File Structure

```
myproject/
├── index.html     # Main HTML structure
├── style.css      # Styling and layout
├── script.js      # Game logic and functionality
└── README.md      # This file
```

## Technical Details

- **Frontend**: Pure HTML, CSS, JavaScript (no frameworks)
- **Data Storage**: In-memory JavaScript objects (resets on page refresh)
- **Multiplayer**: Simulated through shared room objects
- **Security**: Educational/demo purposes only (no real authentication)

## Game Rules

1. Players submit one guess between 1-100
2. Secret number is randomly generated between 1-100
3. Player with guess closest to secret number wins
4. In case of tie, earliest joiner wins
5. Host receives fixed fee, winner gets remaining prize pool

## Customization

You can easily modify:
- Entry fees in the dropdown (edit `index.html`)
- Player count limits (edit `index.html`)
- Prize distribution formula (edit `script.js`)
- Styling and colors (edit `style.css`)

## Limitations

- Data persists only during browser session
- No persistent storage between sessions
- Single browser tab limitation
- Demo/educational purposes only

## Browser Support

Works in all modern browsers:
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Development Notes

This is a client-side only application designed for educational purposes. For production use, you would need:
- Backend server for persistent data storage
- WebSocket connections for real multiplayer
- Database for user accounts and game history
- Proper authentication system