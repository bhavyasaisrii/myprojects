// Game State Management
let gameState = {
    currentPlayer: null,
    currentRoom: null,
    rooms: {}, // Store all rooms
    isHost: false
};

// DOM Elements
const screens = {
    login: document.getElementById('loginScreen'),
    lobby: document.getElementById('lobbyScreen'),
    room: document.getElementById('roomScreen'),
    game: document.getElementById('gameScreen'),
    results: document.getElementById('resultsScreen')
};

const elements = {
    playerName: document.getElementById('playerName'),
    loginBtn: document.getElementById('loginBtn'),
    displayName: document.getElementById('displayName'),
    createRoomBtn: document.getElementById('createRoomBtn'),
    joinRoomBtn: document.getElementById('joinRoomBtn'),
    createRoomForm: document.getElementById('createRoomForm'),
    joinRoomForm: document.getElementById('joinRoomForm'),
    playerCount: document.getElementById('playerCount'),
    entryFee: document.getElementById('entryFee'),
    confirmCreateBtn: document.getElementById('confirmCreateBtn'),
    cancelCreateBtn: document.getElementById('cancelCreateBtn'),
    roomCode: document.getElementById('roomCode'),
    confirmJoinBtn: document.getElementById('confirmJoinBtn'),
    cancelJoinBtn: document.getElementById('cancelJoinBtn'),
    roomCodeDisplay: document.getElementById('roomCodeDisplay'),
    currentPlayers: document.getElementById('currentPlayers'),
    totalPlayers: document.getElementById('totalPlayers'),
    feeAmount: document.getElementById('feeAmount'),
    roomStatus: document.getElementById('roomStatus'),
    playersList: document.getElementById('playersList'),
    hostControls: document.getElementById('hostControls'),
    startGameBtn: document.getElementById('startGameBtn'),
    leaveRoomBtn: document.getElementById('leaveRoomBtn'),
    guessForm: document.getElementById('guessForm'),
    playerGuess: document.getElementById('playerGuess'),
    submitGuessBtn: document.getElementById('submitGuessBtn'),
    submittedCount: document.getElementById('submittedCount'),
    totalPlayerCount: document.getElementById('totalPlayerCount'),
    secretNumber: document.getElementById('secretNumber'),
    finalGuesses: document.getElementById('finalGuesses'),
    winnerName: document.getElementById('winnerName'),
    totalPool: document.getElementById('totalPool'),
    hostFee: document.getElementById('hostFee'),
    winnerPrize: document.getElementById('winnerPrize'),
    playAgainBtn: document.getElementById('playAgainBtn')
};

// Utility Functions
function showScreen(screenName) {
    console.log('Switching to screen:', screenName);
    Object.values(screens).forEach(screen => screen.classList.remove('active'));
    if (screens[screenName]) {
        screens[screenName].classList.add('active');
        console.log('Screen activated:', screenName);
    } else {
        console.error('Screen not found:', screenName);
    }
}

function generateRoomCode() {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
}

function showMessage(message, isError = false) {
    // Simple alert for now - can be enhanced with better UI
    alert(message);
}

// Login Logic
elements.loginBtn.addEventListener('click', () => {
    console.log('Login button clicked');
    const name = elements.playerName.value.trim();
    console.log('Name entered:', name);
    if (!name) {
        showMessage('Please enter your name');
        return;
    }
    
    gameState.currentPlayer = name;
    elements.displayName.textContent = name;
    console.log('Switching to lobby screen');
    showScreen('lobby');
});

// Allow Enter key for login
elements.playerName.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        elements.loginBtn.click();
    }
});

// Lobby Logic
elements.createRoomBtn.addEventListener('click', () => {
    elements.createRoomForm.classList.add('active');
    elements.joinRoomForm.classList.remove('active');
});

elements.joinRoomBtn.addEventListener('click', () => {
    elements.joinRoomForm.classList.add('active');
    elements.createRoomForm.classList.remove('active');
});

elements.cancelCreateBtn.addEventListener('click', () => {
    elements.createRoomForm.classList.remove('active');
});

elements.cancelJoinBtn.addEventListener('click', () => {
    elements.joinRoomForm.classList.remove('active');
});

// Create Room Logic
elements.confirmCreateBtn.addEventListener('click', () => {
    const playerCount = parseInt(elements.playerCount.value);
    const entryFee = parseInt(elements.entryFee.value);
    
    const roomCode = generateRoomCode();
    const room = {
        code: roomCode,
        host: gameState.currentPlayer,
        playerCount: playerCount,
        entryFee: entryFee,
        players: [{ name: gameState.currentPlayer, isHost: true, guess: null, ready: false }],
        status: 'waiting',
        secretNumber: null,
        startTime: Date.now()
    };
    
    gameState.rooms[roomCode] = room;
    gameState.currentRoom = roomCode;
    gameState.isHost = true;
    
    updateRoomDisplay();
    showScreen('room');
    elements.createRoomForm.classList.remove('active');
});

// Join Room Logic
elements.confirmJoinBtn.addEventListener('click', () => {
    const roomCode = elements.roomCode.value.trim().toUpperCase();
    
    if (!roomCode) {
        showMessage('Please enter a room code');
        return;
    }
    
    const room = gameState.rooms[roomCode];
    if (!room) {
        showMessage('Room not found');
        return;
    }
    
    if (room.status !== 'waiting') {
        showMessage('Game already started or room is full');
        return;
    }
    
    if (room.players.length >= room.playerCount) {
        showMessage('Room is full');
        return;
    }
    
    // Check if player is already in room
    if (room.players.some(p => p.name === gameState.currentPlayer)) {
        showMessage('You are already in this room');
        return;
    }
    
    room.players.push({
        name: gameState.currentPlayer,
        isHost: false,
        guess: null,
        ready: false
    });
    
    gameState.currentRoom = roomCode;
    gameState.isHost = false;
    
    updateRoomDisplay();
    showScreen('room');
    elements.joinRoomForm.classList.remove('active');
    elements.roomCode.value = '';
});

// Room Logic
function updateRoomDisplay() {
    const room = gameState.rooms[gameState.currentRoom];
    if (!room) return;
    
    elements.roomCodeDisplay.textContent = room.code;
    elements.currentPlayers.textContent = room.players.length;
    elements.totalPlayers.textContent = room.playerCount;
    elements.feeAmount.textContent = `₹${room.entryFee}`;
    elements.roomStatus.textContent = room.status === 'waiting' ? 'Waiting for players' : 'Game in progress';
    
    // Update players list
    elements.playersList.innerHTML = '';
    room.players.forEach(player => {
        const li = document.createElement('li');
        li.innerHTML = `
            ${player.name}
            ${player.isHost ? '<span class="host-tag">HOST</span>' : ''}
            ${player.guess !== null ? '<span class="ready-tag">READY</span>' : ''}
        `;
        elements.playersList.appendChild(li);
    });
    
    // Show appropriate controls
    if (gameState.isHost) {
        elements.hostControls.style.display = 'block';
        elements.guessForm.style.display = 'none';
        elements.startGameBtn.disabled = room.players.length < 2;
    } else {
        elements.hostControls.style.display = 'none';
        elements.guessForm.style.display = 'block';
        elements.submitGuessBtn.disabled = false;
    }
}

elements.leaveRoomBtn.addEventListener('click', () => {
    const room = gameState.rooms[gameState.currentRoom];
    if (room && gameState.isHost) {
        // Remove room if host leaves
        delete gameState.rooms[gameState.currentRoom];
    } else if (room) {
        // Remove player from room
        room.players = room.players.filter(p => p.name !== gameState.currentPlayer);
        if (room.players.length === 0) {
            delete gameState.rooms[gameState.currentRoom];
        }
    }
    
    gameState.currentRoom = null;
    gameState.isHost = false;
    showScreen('lobby');
});

// Start Game Logic (Host only)
elements.startGameBtn.addEventListener('click', () => {
    const room = gameState.rooms[gameState.currentRoom];
    if (room.players.length < 2) {
        showMessage('Need at least 2 players to start');
        return;
    }
    
    room.status = 'playing';
    room.secretNumber = Math.floor(Math.random() * 100) + 1;
    
    updateRoomDisplay();
    showScreen('game');
    
    // Reset guess submissions
    room.players.forEach(player => {
        player.guess = null;
    });
    
    elements.submittedCount.textContent = '0';
    elements.totalPlayerCount.textContent = room.players.length;
});

// Submit Guess Logic
elements.submitGuessBtn.addEventListener('click', () => {
    const guess = parseInt(elements.playerGuess.value);
    
    if (isNaN(guess) || guess < 1 || guess > 100) {
        showMessage('Please enter a valid number between 1 and 100');
        return;
    }
    
    const room = gameState.rooms[gameState.currentRoom];
    const player = room.players.find(p => p.name === gameState.currentPlayer);
    
    if (player) {
        player.guess = guess;
        player.ready = true;
        
        elements.playerGuess.value = '';
        elements.submitGuessBtn.disabled = true;
        
        // Update submission count
        const submittedCount = room.players.filter(p => p.guess !== null).length;
        elements.submittedCount.textContent = submittedCount;
        
        // Check if all players submitted
        if (submittedCount === room.players.length) {
            setTimeout(showResults, 1000); // Small delay for UX
        }
    }
});

// Results Logic
function showResults() {
    const room = gameState.rooms[gameState.currentRoom];
    
    // Calculate winner
    let winner = null;
    let minDifference = Infinity;
    
    room.players.forEach(player => {
        const difference = Math.abs(player.guess - room.secretNumber);
        if (difference < minDifference) {
            minDifference = difference;
            winner = player;
        }
    });
    
    // Handle ties (closest player who joined first wins)
    const tiedPlayers = room.players.filter(player => 
        Math.abs(player.guess - room.secretNumber) === minDifference
    );
    
    if (tiedPlayers.length > 1) {
        // Find the one who joined first (earliest in array)
        winner = tiedPlayers.reduce((prev, current) => {
            const prevIndex = room.players.indexOf(prev);
            const currentIndex = room.players.indexOf(current);
            return prevIndex < currentIndex ? prev : current;
        });
    }
    
    // Calculate prize money
    const totalPool = room.playerCount * room.entryFee;
    const hostFee = room.playerCount * 10; // ₹10 per player
    const winnerPrize = totalPool - hostFee;
    
    // Update results display
    elements.secretNumber.textContent = room.secretNumber;
    elements.winnerName.textContent = winner.name;
    
    // Show all guesses
    elements.finalGuesses.innerHTML = '';
    room.players.forEach(player => {
        const li = document.createElement('li');
        const difference = Math.abs(player.guess - room.secretNumber);
        li.innerHTML = `
            <span>${player.name}: ${player.guess}</span>
            <span>(Difference: ${difference})</span>
        `;
        elements.finalGuesses.appendChild(li);
    });
    
    elements.totalPool.textContent = `₹${totalPool}`;
    elements.hostFee.textContent = `₹${hostFee}`;
    elements.winnerPrize.textContent = `₹${winnerPrize}`;
    
    showScreen('results');
}

// Play Again Logic
elements.playAgainBtn.addEventListener('click', () => {
    const room = gameState.rooms[gameState.currentRoom];
    
    // Reset room for new game
    room.status = 'waiting';
    room.secretNumber = null;
    room.players.forEach(player => {
        player.guess = null;
        player.ready = false;
    });
    
    updateRoomDisplay();
    showScreen('room');
});

// Auto-refresh room display (simulating real-time updates)
setInterval(() => {
    if (gameState.currentRoom && screens.room.classList.contains('active')) {
        updateRoomDisplay();
    }
}, 1000);

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    showScreen('login');
});