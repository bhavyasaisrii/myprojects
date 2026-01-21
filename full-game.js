// Complete Number Guessing Game Implementation
// Author: AI Assistant
// Date: 2026-01-21
// Description: Full multiplayer number guessing game with room system

// Game state management
let gameState = {
    currentPlayer: null,
    currentRoom: null,
    rooms: {}, // Store all active rooms
    isHost: false
};

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    console.log('Game initializing...');
    
    // Get all screen elements
    const screens = {
        login: document.getElementById('loginScreen'),
        lobby: document.getElementById('lobbyScreen'),
        room: document.getElementById('roomScreen'),
        game: document.getElementById('gameScreen'),
        results: document.getElementById('resultsScreen')
    };
    
    // Validate all screens exist
    Object.keys(screens).forEach(key => {
        if (!screens[key]) {
            console.error(`Missing screen element: ${key}`);
        }
    });
    
    // Screen navigation function
    function showScreen(screenName) {
        console.log('Navigating to:', screenName);
        
        // Hide all screens
        Object.values(screens).forEach(screen => {
            if (screen) {
                screen.classList.remove('active');
            }
        });
        
        // Show target screen
        if (screens[screenName]) {
            screens[screenName].classList.add('active');
            console.log('Screen activated:', screenName);
        } else {
            console.error('Screen not found:', screenName);
        }
    }
    
    // Utility functions
    function generateRoomCode() {
        // Generate unique 6-character room code
        return Math.random().toString(36).substring(2, 8).toUpperCase();
    }
    
    function showMessage(message, isError = false) {
        alert(message);
    }
    
    // Update room display with current players and status
    function updateRoomDisplay() {
        const room = gameState.rooms[gameState.currentRoom];
        if (!room) return;
        
        // Update room info display
        document.getElementById('roomCodeDisplay').textContent = room.code;
        document.getElementById('currentPlayers').textContent = room.players.length;
        document.getElementById('totalPlayers').textContent = room.playerCount;
        document.getElementById('feeAmount').textContent = `₹${room.entryFee}`;
        document.getElementById('roomStatus').textContent = 
            room.status === 'waiting' ? 'Waiting for players' : 'Game in progress';
        
        // Update players list
        const playersList = document.getElementById('playersList');
        playersList.innerHTML = '';
        room.players.forEach(player => {
            const li = document.createElement('li');
            li.innerHTML = `
                ${player.name}
                ${player.isHost ? '<span class="host-tag">HOST</span>' : ''}
                ${player.guess !== null ? '<span class="ready-tag">READY</span>' : ''}
            `;
            playersList.appendChild(li);
        });
        
        // Show appropriate controls based on role
        const hostControls = document.getElementById('hostControls');
        const guessForm = document.getElementById('guessForm');
        const startGameBtn = document.getElementById('startGameBtn');
        
        if (gameState.isHost) {
            hostControls.style.display = 'block';
            guessForm.style.display = 'none';
            startGameBtn.disabled = room.players.length < 2;
        } else {
            hostControls.style.display = 'none';
            guessForm.style.display = 'block';
            document.getElementById('submitGuessBtn').disabled = false;
        }
    }
    
    // === LOGIN SCREEN LOGIC ===
    const loginBtn = document.getElementById('loginBtn');
    const playerNameInput = document.getElementById('playerName');
    const displayNameSpan = document.getElementById('displayName');
    
    if (loginBtn && playerNameInput) {
        loginBtn.addEventListener('click', function() {
            const name = playerNameInput.value.trim();
            if (!name) {
                showMessage('Please enter your name');
                return;
            }
            
            gameState.currentPlayer = name;
            if (displayNameSpan) {
                displayNameSpan.textContent = name;
            }
            
            console.log('User logged in:', name);
            showScreen('lobby');
        });
        
        // Enter key support for login
        playerNameInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                loginBtn.click();
            }
        });
    }
    
    // === LOBBY SCREEN LOGIC ===
    const createRoomBtn = document.getElementById('createRoomBtn');
    const joinRoomBtn = document.getElementById('joinRoomBtn');
    const createRoomForm = document.getElementById('createRoomForm');
    const joinRoomForm = document.getElementById('joinRoomForm');
    
    if (createRoomBtn) {
        createRoomBtn.addEventListener('click', function() {
            createRoomForm.classList.add('active');
            joinRoomForm.classList.remove('active');
        });
    }
    
    if (joinRoomBtn) {
        joinRoomBtn.addEventListener('click', function() {
            joinRoomForm.classList.add('active');
            createRoomForm.classList.remove('active');
        });
    }
    
    // Cancel buttons
    const cancelCreateBtn = document.getElementById('cancelCreateBtn');
    const cancelJoinBtn = document.getElementById('cancelJoinBtn');
    
    if (cancelCreateBtn) {
        cancelCreateBtn.addEventListener('click', function() {
            createRoomForm.classList.remove('active');
        });
    }
    
    if (cancelJoinBtn) {
        cancelJoinBtn.addEventListener('click', function() {
            joinRoomForm.classList.remove('active');
        });
    }
    
    // === CREATE ROOM LOGIC ===
    const confirmCreateBtn = document.getElementById('confirmCreateBtn');
    const playerCountSelect = document.getElementById('playerCount');
    const entryFeeSelect = document.getElementById('entryFee');
    
    if (confirmCreateBtn && playerCountSelect && entryFeeSelect) {
        confirmCreateBtn.addEventListener('click', function() {
            const playerCount = parseInt(playerCountSelect.value);
            const entryFee = parseInt(entryFeeSelect.value);
            
            // Create new room
            const roomCode = generateRoomCode();
            const room = {
                code: roomCode,
                host: gameState.currentPlayer,
                playerCount: playerCount,
                entryFee: entryFee,
                players: [{
                    name: gameState.currentPlayer,
                    isHost: true,
                    guess: null,
                    ready: false
                }],
                status: 'waiting',
                secretNumber: null
            };
            
            gameState.rooms[roomCode] = room;
            gameState.currentRoom = roomCode;
            gameState.isHost = true;
            
            console.log('Room created:', roomCode);
            updateRoomDisplay();
            showScreen('room');
            createRoomForm.classList.remove('active');
        });
    }
    
    // === JOIN ROOM LOGIC ===
    const confirmJoinBtn = document.getElementById('confirmJoinBtn');
    const roomCodeInput = document.getElementById('roomCode');
    
    if (confirmJoinBtn && roomCodeInput) {
        confirmJoinBtn.addEventListener('click', function() {
            const roomCode = roomCodeInput.value.trim().toUpperCase();
            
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
            
            // Check if player already in room
            if (room.players.some(p => p.name === gameState.currentPlayer)) {
                showMessage('You are already in this room');
                return;
            }
            
            // Add player to room
            room.players.push({
                name: gameState.currentPlayer,
                isHost: false,
                guess: null,
                ready: false
            });
            
            gameState.currentRoom = roomCode;
            gameState.isHost = false;
            
            console.log('Joined room:', roomCode);
            updateRoomDisplay();
            showScreen('room');
            joinRoomForm.classList.remove('active');
            roomCodeInput.value = '';
        });
    }
    
    // === ROOM SCREEN LOGIC ===
    const leaveRoomBtn = document.getElementById('leaveRoomBtn');
    const startGameBtn = document.getElementById('startGameBtn');
    
    if (leaveRoomBtn) {
        leaveRoomBtn.addEventListener('click', function() {
            const room = gameState.rooms[gameState.currentRoom];
            
            if (room) {
                if (gameState.isHost) {
                    // Host leaving - remove entire room
                    delete gameState.rooms[gameState.currentRoom];
                } else {
                    // Regular player leaving - remove from room
                    room.players = room.players.filter(p => p.name !== gameState.currentPlayer);
                    if (room.players.length === 0) {
                        delete gameState.rooms[gameState.currentRoom];
                    }
                }
            }
            
            gameState.currentRoom = null;
            gameState.isHost = false;
            showScreen('lobby');
        });
    }
    
    if (startGameBtn) {
        startGameBtn.addEventListener('click', function() {
            const room = gameState.rooms[gameState.currentRoom];
            
            if (room.players.length < 2) {
                showMessage('Need at least 2 players to start');
                return;
            }
            
            // Start the game
            room.status = 'playing';
            room.secretNumber = Math.floor(Math.random() * 100) + 1;
            
            console.log('Game started with secret number:', room.secretNumber);
            updateRoomDisplay();
            showScreen('game');
            
            // Reset player guesses for new game
            room.players.forEach(player => {
                player.guess = null;
            });
            
            // Update game screen counters
            document.getElementById('submittedCount').textContent = '0';
            document.getElementById('totalPlayerCount').textContent = room.players.length;
        });
    }
    
    // === GAME PLAY LOGIC ===
    const submitGuessBtn = document.getElementById('submitGuessBtn');
    const playerGuessInput = document.getElementById('playerGuess');
    
    if (submitGuessBtn && playerGuessInput) {
        submitGuessBtn.addEventListener('click', function() {
            const guess = parseInt(playerGuessInput.value);
            
            if (isNaN(guess) || guess < 1 || guess > 100) {
                showMessage('Please enter a valid number between 1 and 100');
                return;
            }
            
            const room = gameState.rooms[gameState.currentRoom];
            const player = room.players.find(p => p.name === gameState.currentPlayer);
            
            if (player) {
                player.guess = guess;
                player.ready = true;
                
                playerGuessInput.value = '';
                submitGuessBtn.disabled = true;
                
                // Update submission counter
                const submittedCount = room.players.filter(p => p.guess !== null).length;
                document.getElementById('submittedCount').textContent = submittedCount;
                
                console.log(`${gameState.currentPlayer} submitted guess: ${guess}`);
                
                // Check if all players submitted
                if (submittedCount === room.players.length) {
                    console.log('All players submitted, calculating results...');
                    setTimeout(showResults, 1000); // Brief delay for UX
                }
            }
        });
    }
    
    // === RESULTS DISPLAY LOGIC ===
    function showResults() {
        const room = gameState.rooms[gameState.currentRoom];
        
        // Calculate winner - player with guess closest to secret number
        let winner = null;
        let minDifference = Infinity;
        
        room.players.forEach(player => {
            const difference = Math.abs(player.guess - room.secretNumber);
            if (difference < minDifference) {
                minDifference = difference;
                winner = player;
            }
        });
        
        // Handle ties - earliest joiner wins
        const tiedPlayers = room.players.filter(player => 
            Math.abs(player.guess - room.secretNumber) === minDifference
        );
        
        if (tiedPlayers.length > 1) {
            winner = tiedPlayers.reduce((prev, current) => {
                const prevIndex = room.players.indexOf(prev);
                const currentIndex = room.players.indexOf(current);
                return prevIndex < currentIndex ? prev : current;
            });
        }
        
        // Calculate prize distribution
        const totalPool = room.playerCount * room.entryFee;
        const hostFee = room.playerCount * 10; // ₹10 per player to host
        const winnerPrize = totalPool - hostFee;
        
        console.log('Game results:');
        console.log('- Secret number:', room.secretNumber);
        console.log('- Winner:', winner.name);
        console.log('- Total pool:', totalPool);
        console.log('- Host fee:', hostFee);
        console.log('- Winner prize:', winnerPrize);
        
        // Update results display
        document.getElementById('secretNumber').textContent = room.secretNumber;
        document.getElementById('winnerName').textContent = winner.name;
        
        // Show all player guesses
        const finalGuesses = document.getElementById('finalGuesses');
        finalGuesses.innerHTML = '';
        room.players.forEach(player => {
            const li = document.createElement('li');
            const difference = Math.abs(player.guess - room.secretNumber);
            li.innerHTML = `
                <span>${player.name}: ${player.guess}</span>
                <span>(Difference: ${difference})</span>
            `;
            finalGuesses.appendChild(li);
        });
        
        // Show prize breakdown
        document.getElementById('totalPool').textContent = `₹${totalPool}`;
        document.getElementById('hostFee').textContent = `₹${hostFee}`;
        document.getElementById('winnerPrize').textContent = `₹${winnerPrize}`;
        
        showScreen('results');
    }
    
    // === PLAY AGAIN LOGIC ===
    const playAgainBtn = document.getElementById('playAgainBtn');
    if (playAgainBtn) {
        playAgainBtn.addEventListener('click', function() {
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
    }
    
    // Auto-refresh room display for real-time updates
    setInterval(() => {
        if (gameState.currentRoom && screens.room.classList.contains('active')) {
            updateRoomDisplay();
        }
    }, 1000);
    
    // Initialize application
    showScreen('login');
    console.log('Game ready!');
});