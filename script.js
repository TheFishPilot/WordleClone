class WordleGame {
    constructor() {
        console.log('WordleGame constructor called');
        this.init();
    }

    init() {
        console.log('Initializing Wordle game...');
        
        // DOM elements
        this.gameBoard = document.getElementById('game-board');
        this.keyboard = document.getElementById('keyboard');
        
        if (!this.gameBoard) {
            console.error('Game board element not found');
            return;
        }

        // Game state
        this.state = {
            targetWord: 'HOUSE', // Fixed word for testing
            guesses: [],
            currentGuess: '',
            currentAttempt: 0,
            keyboardStatus: {},
            gameStatus: 'playing', // 'playing', 'won', 'lost'
            stats: {
                played: 0,
                won: 0,
                currentStreak: 0,
                maxStreak: 0,
                guessDistribution: Array(7).fill(0) // indices 1-6 for guesses, 0 unused
            }
        };
        
        this.createGameBoard();
        this.setupKeyboardListeners();
        this.setupEventListeners();
        
        console.log('Wordle game initialized successfully');
    }

    createGameBoard() {
        console.log('Creating game board...');
        
        // Clear existing content
        this.gameBoard.innerHTML = '';
        
        for (let i = 0; i < 6; i++) {
            const row = document.createElement('div');
            row.className = 'board-row';
            row.setAttribute('data-row', i);
            
            for (let j = 0; j < 5; j++) {
                const tile = document.createElement('div');
                tile.className = 'tile';
                tile.setAttribute('data-row', i);
                tile.setAttribute('data-col', j);
                tile.textContent = ''; // Ensure tile is empty
                row.appendChild(tile);
            }
            
            this.gameBoard.appendChild(row);
        }
        
        console.log('Game board created with', this.gameBoard.children.length, 'rows');
    }

    setupKeyboardListeners() {
        console.log('Setting up keyboard listeners...');
        
        // On-screen keyboard clicks
        const keys = document.querySelectorAll('.key');
        console.log('Found keys:', keys.length);
        
        keys.forEach((key, index) => {
            key.addEventListener('click', (e) => {
                e.preventDefault();
                const keyValue = key.getAttribute('data-key');
                console.log(`Key ${index} clicked:`, keyValue);
                this.handleKeyPress(keyValue);
            });
        });

        // Physical keyboard input
        document.addEventListener('keydown', (e) => {
            if (this.state.gameStatus !== 'playing') return;
            
            console.log('Physical key pressed:', e.key);
            
            if (e.key === 'Enter') {
                e.preventDefault();
                this.handleKeyPress('enter');
            } else if (e.key === 'Backspace') {
                e.preventDefault();
                this.handleKeyPress('backspace');
            } else if (e.key.match(/^[a-zA-Z]$/)) {
                e.preventDefault();
                this.handleKeyPress(e.key.toLowerCase());
            }
        });
        
        console.log('Keyboard listeners setup complete');
    }

    setupEventListeners() {
        // Simple modal controls for now
        console.log('Setting up event listeners...');
    }

    handleKeyPress(key) {
        console.log('Handling key press:', key, 'Game status:', this.state.gameStatus);
        
        if (this.state.gameStatus !== 'playing') {
            console.log('Game not playing, ignoring key');
            return;
        }

        switch (key) {
            case 'enter':
                console.log('Enter key pressed');
                this.submitGuess();
                break;
            case 'backspace':
                console.log('Backspace key pressed');
                this.deleteLetter();
                break;
            default:
                if (key.match(/^[a-z]$/)) {
                    console.log('Letter key pressed:', key);
                    this.addLetter(key.toUpperCase());
                }
                break;
        }
    }

    addLetter(letter) {
        console.log('Adding letter:', letter, 'Current guess:', this.state.currentGuess);
        
        if (this.state.currentGuess.length < 5) {
            this.state.currentGuess += letter;
            console.log('New current guess:', this.state.currentGuess);
            this.updateCurrentRow();
        } else {
            console.log('Already 5 letters, not adding:', letter);
            this.showToast('Only 5 letters allowed');
        }
    }

    deleteLetter() {
        console.log('Deleting letter. Current guess before:', this.state.currentGuess);
        
        if (this.state.currentGuess.length > 0) {
            this.state.currentGuess = this.state.currentGuess.slice(0, -1);
            console.log('Current guess after delete:', this.state.currentGuess);
            this.updateCurrentRow();
        }
    }

    updateCurrentRow() {
        console.log('Updating current row:', this.state.currentAttempt);
        
        const row = this.state.currentAttempt;
        const tiles = document.querySelectorAll(`[data-row="${row}"]`);
        
        console.log('Found tiles for row', row, ':', tiles.length);
        
        tiles.forEach((tile, col) => {
            if (col < this.state.currentGuess.length) {
                tile.textContent = this.state.currentGuess[col];
                tile.classList.add('filled');
                console.log('Set tile', col, 'to:', this.state.currentGuess[col]);
            } else {
                tile.textContent = '';
                tile.classList.remove('filled');
                console.log('Cleared tile', col);
            }
        });
    }

    submitGuess() {
        console.log('Submitting guess:', this.state.currentGuess);
        
        if (this.state.currentGuess.length !== 5) {
            this.showToast('Not enough letters');
            return;
        }

        if (this.state.currentGuess === this.state.targetWord) {
            this.state.gameStatus = 'won';
            this.showToast('🎉 Congratulations!');
        } else if (this.state.currentAttempt >= 5) {
            this.state.gameStatus = 'lost';
            this.showToast('Game Over! The word was ' + this.state.targetWord);
        } else {
            this.state.currentAttempt++;
            this.state.currentGuess = '';
            this.updateCurrentRow();
        }
    }

    showToast(message) {
        console.log('Showing toast:', message);
        
        // Remove existing toast if any
        let toast = document.getElementById('toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'toast';
            toast.className = 'toast';
            toast.style.cssText = `
                position: fixed;
                top: 20px;
                left: 50%;
                transform: translateX(-50%) translateY(-100px);
                background-color: #d3d6da;
                color: #1a1a1b;
                border-radius: 4px;
                padding: 12px 20px;
                font-size: 14px;
                font-weight: 700;
                opacity: 0;
                transition: transform 0.3s, opacity 0.3s;
                z-index: 2000;
            `;
            document.body.appendChild(toast);
        }
        
        toast.textContent = message;
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(-50%) translateY(0)';
        
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-50%) translateY(-100px)';
        }, 2000);
    }
}

// Initialize game when DOM is ready
console.log('Starting Wordle game initialization...');

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        console.log('DOM fully loaded');
        window.game = new WordleGame();
    });
} else {
    console.log('DOM already loaded');
    window.game = new WordleGame();
}