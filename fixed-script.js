// Fixed Game State Management
let gameState = {
    currentPlayer: null,
    currentRoom: null,
    rooms: {},
    isHost: false
};

// Wait for DOM to load completely
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Loaded');
    
    // Get all screen elements
    const screens = {
        login: document.getElementById('loginScreen'),
        lobby: document.getElementById('lobbyScreen'),
        room: document.getElementById('roomScreen'),
        game: document.getElementById('gameScreen'),
        results: document.getElementById('resultsScreen')
    };
    
    // Validate screens exist
    Object.keys(screens).forEach(key => {
        if (!screens[key]) {
            console.error(`Screen element not found: ${key}`);
        }
    });
    
    // Screen switching function
    function showScreen(screenName) {
        console.log('Switching to screen:', screenName);
        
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
    
    // Login functionality
    const loginBtn = document.getElementById('loginBtn');
    const playerNameInput = document.getElementById('playerName');
    const displayNameSpan = document.getElementById('displayName');
    
    if (loginBtn && playerNameInput) {
        loginBtn.addEventListener('click', function() {
            console.log('Login button clicked');
            const name = playerNameInput.value.trim();
            console.log('Name:', name);
            
            if (!name) {
                alert('Please enter your name');
                return;
            }
            
            gameState.currentPlayer = name;
            if (displayNameSpan) {
                displayNameSpan.textContent = name;
            }
            
            console.log('Switching to lobby');
            showScreen('lobby');
        });
        
        // Enter key support
        playerNameInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                loginBtn.click();
            }
        });
    } else {
        console.error('Login elements not found');
    }
    
    // Initialize with login screen
    showScreen('login');
    console.log('App initialized');
});