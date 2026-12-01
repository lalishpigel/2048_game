let board;
let score = 0;
let gameLocked = false; // true while a win / game-over screen is showing
let winShown = false;   // the win screen is shown only once per game

// Nobody is logged in -> go to the login page instead of crashing
const player = JSON.parse(localStorage.getItem("currentUser"));
if (player === null) {
    window.location.replace("log_in.html");
} else {
    document.getElementById("player").innerText = "Player: " + player.name;
}

const winSound = new Audio('../audio/clapping.wav');
const loseSound = new Audio('../audio/a.mp3');

const playSound = (sound) => {
    sound.currentTime = 0;
    const promise = sound.play();
    if (promise !== undefined) {
        promise.catch(() => { }); // browsers may block autoplay - ignore
    }
};

const startNewGame = () => {
    board = [
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0]
    ];
    score = 0;
    gameLocked = false;
    winShown = false;

    document.getElementById('game-over-overlay').style.display = 'none';
    const winOverlay = document.getElementById('win-overlay');
    if (winOverlay) winOverlay.remove();

    updateBoard();
    addRandomTile();
    addRandomTile();
};

const newGame = () => {
    window.location.href = "game.html";
};

const exitGame = () => {
    window.location.href = "home.html";
};

// Saves the best score and the biggest tile of the current player
const saveProgress = () => {
    if (player === null) return;

    let maxTile = 0;
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            if (board[i][j] > maxTile) maxTile = board[i][j];
        }
    }
    player.highscore = Math.max(parseInt(player.highscore) || 0, score);
    player.highvalue = Math.max(parseInt(player.highvalue) || 0, maxTile);

    try {
        localStorage.setItem("currentUser", JSON.stringify(player));
        const users = JSON.parse(localStorage.getItem("users")) || [];
        const index = users.findIndex((user) => user.id === player.id);
        if (index !== -1) {
            users[index] = player;
            localStorage.setItem("users", JSON.stringify(users));
        }
    } catch (error) {
        console.error("Could not save progress:", error);
    }
};

const showWinOverlay = () => {
    gameLocked = true;
    saveProgress();
    playSound(winSound);

    const winOverlay = document.createElement('div');
    winOverlay.id = 'win-overlay';

    const winText = document.createElement('div');
    winText.className = 'win-text';
    winText.textContent = 'You Win!';

    const buttonsContainer = document.createElement('div');
    buttonsContainer.className = 'win-buttons';

    const newGameButton = document.createElement('button');
    newGameButton.textContent = 'New Game';
    newGameButton.onclick = newGame;

    const exitButton = document.createElement('button');
    exitButton.textContent = 'Exit';
    exitButton.onclick = exitGame;

    buttonsContainer.appendChild(newGameButton);
    buttonsContainer.appendChild(exitButton);

    winOverlay.appendChild(winText);
    winOverlay.appendChild(buttonsContainer);
    document.body.appendChild(winOverlay);

    winOverlay.style.display = 'flex';
};

const showGameOver = () => {
    gameLocked = true;
    saveProgress();
    playSound(loseSound);

    // the overlay and its buttons already exist in game.html
    document.getElementById('game-over-overlay').style.display = 'flex';
};

const updateBoard = () => {
    const gridCells = document.querySelectorAll('.grid-cell');
    gridCells.forEach((cell, index) => {
        const row = Math.floor(index / 4);
        const col = index % 4;
        const value = board[row][col];
        if (value === 0) {
            cell.textContent = '';
            cell.style.backgroundColor = '#ccc0b3';
        } else {
            cell.textContent = value;
            cell.style.backgroundColor = getTileColor(value);
        }
    });
    const best = Math.max(player ? (parseInt(player.highscore) || 0) : 0, score);
    document.getElementById('score').textContent = `Score: ${score} | Best: ${best}`;
};

// returns true when the player reached 2048 (and the win screen was shown)
const isWinner = () => {
    if (winShown) return false;
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            if (board[i][j] === 2048) {
                winShown = true;
                showWinOverlay();
                return true;
            }
        }
    }
    return false;
};

const isGameOver = () => {
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            if (board[i][j] === 0) {
                return;
            }
        }
    }
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 3; j++) {
            if (board[i][j] === board[i][j + 1]) {
                return;
            }
        }
    }
    for (let j = 0; j < 4; j++) {
        for (let i = 0; i < 3; i++) {
            if (board[i][j] === board[i + 1][j]) {
                return;
            }
        }
    }
    showGameOver();
};

const isFinished = () => {
    if (isWinner()) return;
    isGameOver();
};

const addRandomTile = () => {
    const emptyTiles = [];
    for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
            if (board[row][col] === 0) {
                emptyTiles.push({ row, col });
            }
        }
    }
    if (emptyTiles.length === 0) return;

    const randomTile = emptyTiles[Math.floor(Math.random() * emptyTiles.length)];
    const value = Math.random() < 0.9 ? 2 : 4;
    board[randomTile.row][randomTile.col] = value;
    updateBoard();
    isFinished();
};

const getTileColor = (value) => {
    switch (value) {
        case 2: return '#eee4da';
        case 4: return '#ede0c8';
        case 8: return '#f2b179';
        case 16: return '#f59563';
        case 32: return '#f67c5f';
        case 64: return '#f65e3b';
        case 128: return '#edcf72';
        case 256: return '#edcc61';
        case 512: return '#edc850';
        case 1024: return '#edc53f';
        case 2048: return '#edc22e';
        default: return '#ccc0b3';
    }
};

// Slides one line of 4 cells towards index 0 and merges equal neighbours once.
// Example: [2, 2, 2, 0] -> [4, 2, 0, 0]
const slideLine = (line) => {
    const numbers = line.filter((value) => value !== 0);
    const result = [];
    for (let i = 0; i < numbers.length; i++) {
        if (i + 1 < numbers.length && numbers[i] === numbers[i + 1]) {
            const merged = numbers[i] * 2;
            result.push(merged);
            score += merged;
            i++; // skip the tile that was merged
        } else {
            result.push(numbers[i]);
        }
    }
    while (result.length < 4) result.push(0);
    return result;
};

const moveBoard = (direction) => {
    const previousBoard = JSON.parse(JSON.stringify(board));
    const order = [0, 1, 2, 3];
    const reversed = [3, 2, 1, 0];

    for (let k = 0; k < 4; k++) {
        // cell coordinates of line k, starting at the wall the tiles move towards
        let cells;
        if (direction === 'left') cells = order.map((c) => [k, c]);
        else if (direction === 'right') cells = reversed.map((c) => [k, c]);
        else if (direction === 'up') cells = order.map((r) => [r, k]);
        else cells = reversed.map((r) => [r, k]); // down

        const newLine = slideLine(cells.map(([r, c]) => board[r][c]));
        cells.forEach(([r, c], index) => {
            board[r][c] = newLine[index];
        });
    }

    if (!boardsAreEqual(previousBoard, board)) {
        saveProgress();
        addRandomTile(); // the board changed -> add a new tile
    } else {
        updateBoard();   // nothing moved
    }
};

const boardsAreEqual = (board1, board2) => {
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            if (board1[i][j] !== board2[i][j]) {
                return false;
            }
        }
    }
    return true;
};

// Arrow keys only - other keys (F5, Ctrl+R, Tab...) keep working normally
document.addEventListener('keydown', (event) => {
    const directions = {
        ArrowUp: 'up',
        ArrowDown: 'down',
        ArrowLeft: 'left',
        ArrowRight: 'right'
    };
    const direction = directions[event.code];
    if (direction === undefined) return;

    event.preventDefault(); // stop the page from scrolling
    if (gameLocked || board === undefined) return;
    moveBoard(direction);
});

function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "log_in.html";
}

document.getElementById("logout").addEventListener("click", logout);

// Start the game when the page loads
if (player !== null) {
    startNewGame();
}
