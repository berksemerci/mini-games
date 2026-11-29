var numSelected = null;
var tileSelected = null;
var board = [];
var solution = [];


var timerInterval;
var seconds = 0;
var isGameActive = false;
var currentDifficulty = null;

const DIFFICULTY_LABELS = { easy: "Kolay", medium: "Orta", hard: "Zor" };

window.onload = function() {
    setupTheme();
    setupHelpModal();
    setupDifficultyModal();
    document.addEventListener('keydown', handleKeyPress);
    drawEmptyBoard();
    createDigits();
    openDifficultyModal();
};


function setupTheme() {
    const themeBtn = document.getElementById('theme-toggle');
    const icon = themeBtn.querySelector('i');
    
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
        icon.classList.replace('ri-moon-line', 'ri-sun-line');
    }

    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        
        if (isDark) {
            icon.classList.replace('ri-moon-line', 'ri-sun-line');
        } else {
            icon.classList.replace('ri-sun-line', 'ri-moon-line');
        }
    });
}


function setupHelpModal() {
    const helpBtn = document.getElementById('help-btn');
    const helpModal = document.getElementById('help-modal');

    helpBtn.addEventListener('click', () => {
        helpModal.style.display = "flex";
    });

    
    window.addEventListener('click', (event) => {
        if (event.target === helpModal) {
            helpModal.style.display = "none";
        }
    });
}

function closeHelpModal() {
    document.getElementById('help-modal').style.display = "none";
}


function setupDifficultyModal() {
    const modal = document.getElementById('difficulty-modal');

    modal.querySelectorAll('.difficulty-option').forEach(option => {
        option.addEventListener('click', () => {
            currentDifficulty = option.dataset.value;
            document.getElementById('difficulty-label').textContent = DIFFICULTY_LABELS[currentDifficulty];
            modal.style.display = "none";
            newGame();
        });
    });

    // Backdrop click closes only when there is a game to return to
    window.addEventListener('click', (event) => {
        if (event.target === modal && isGameActive) {
            closeDifficultyModal();
        }
    });
}

function openDifficultyModal() {
    const modal = document.getElementById('difficulty-modal');
    document.getElementById('win-modal').style.display = "none";

    // Highlight the current level; allow cancelling only mid-game
    modal.querySelectorAll('.difficulty-option').forEach(option => {
        option.classList.toggle('selected', option.dataset.value === currentDifficulty);
    });
    document.getElementById('difficulty-close').style.display = isGameActive ? "" : "none";

    modal.style.display = "flex";
}

function closeDifficultyModal() {
    if (!isGameActive) return;
    document.getElementById('difficulty-modal').style.display = "none";
}

function drawEmptyBoard() {
    const boardDiv = document.getElementById("board");
    boardDiv.innerHTML = "";
    for (let i = 0; i < 81; i++) {
        const tile = document.createElement("div");
        tile.classList.add("tile");
        boardDiv.appendChild(tile);
    }
}


function newGame() {
    if (!currentDifficulty) {
        openDifficultyModal();
        return;
    }
    board = Array(9).fill().map(() => Array(9).fill(0));
    solution = Array(9).fill().map(() => Array(9).fill(0));
    document.getElementById("board").innerHTML = "";
    tileSelected = null;
    
    document.getElementById('win-modal').style.display = "none";

    
    let holes = 43;
    if (currentDifficulty === "easy") holes = 30;
    else if (currentDifficulty === "medium") holes = 43;
    else if (currentDifficulty === "hard") holes = 56;

    generateSolution(solution);
    board = JSON.parse(JSON.stringify(solution));
    removeNumbers(board, holes); 

    drawBoard();
    createDigits();
    
    resetTimer();
    startTimer();
    updateHighScoreDisplay();
    isGameActive = true;
}


function startTimer() {
    clearInterval(timerInterval);
    seconds = 0;
    document.getElementById("timer").innerText = "00:00";
    
    timerInterval = setInterval(() => {
        seconds++;
        document.getElementById("timer").innerText = formatTime(seconds);
    }, 1000);
}

function resetTimer() {
    clearInterval(timerInterval);
    seconds = 0;
    document.getElementById("timer").innerText = "00:00";
}

function formatTime(totalSeconds) {
    const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const s = (totalSeconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
}

function updateHighScoreDisplay() {
    const best = localStorage.getItem(`sudoku-highscore-${currentDifficulty}`);
    const display = document.getElementById("best-time");
    if (best) {
        display.innerText = formatTime(best);
    } else {
        display.innerText = "--:--";
    }
}


function showWinModal() {
    const modal = document.getElementById("win-modal");
    document.getElementById("modal-time").innerText = formatTime(seconds);
    modal.style.display = "flex";
}

function closeModal() {
    openDifficultyModal();
}


function checkWin() {
    let isFull = true;
    let hasError = false;
    const tiles = document.querySelectorAll(".tile");
    tiles.forEach(t => {
        if(t.classList.contains("tile-error")) hasError = true;
        if(t.innerText === "") isFull = false;
    });

    if(isFull && !hasError && isGameActive) {
        isGameActive = false;
        clearInterval(timerInterval);
        
        
        const currentBest = localStorage.getItem(`sudoku-highscore-${currentDifficulty}`);
        if (!currentBest || seconds < parseInt(currentBest)) {
            localStorage.setItem(`sudoku-highscore-${currentDifficulty}`, seconds);
        }
        
        showWinModal();
    }
}

function drawBoard() {
    const boardDiv = document.getElementById("board");
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            let tile = document.createElement("div");
            tile.id = r.toString() + "-" + c.toString();
            tile.classList.add("tile");
            
            if (board[r][c] != 0) {
                tile.innerText = board[r][c];
                tile.classList.add("tile-start");
            } else {
                tile.addEventListener("click", selectTile);
                tile.addEventListener("dragover", function(e) { e.preventDefault(); tile.classList.add("drag-over"); });
                tile.addEventListener("dragleave", function() { tile.classList.remove("drag-over"); });
                tile.addEventListener("drop", function(e) {
                    e.preventDefault();
                    tile.classList.remove("drag-over");
                    const num = e.dataTransfer.getData("text/plain");
                    if (num) fillTile(this, r, c, parseInt(num));
                });
            }
            boardDiv.appendChild(tile);
        }
    }
}

function createDigits() {
    const digitsDiv = document.getElementById("digits");
    digitsDiv.innerHTML = ""; 

    for (let i = 1; i <= 9; i++) {
        let numberDiv = document.createElement("div");
        numberDiv.id = i;
        numberDiv.innerText = i;
        numberDiv.classList.add("number");
        numberDiv.draggable = true; 

        numberDiv.addEventListener("click", function() {
            if (tileSelected && !tileSelected.classList.contains("tile-start")) {
                let coords = tileSelected.id.split("-");
                let r = parseInt(coords[0]);
                let c = parseInt(coords[1]);
                fillTile(tileSelected, r, c, i);
            }
        });

        numberDiv.addEventListener("dragstart", function(e) {
            e.dataTransfer.setData("text/plain", i);
            if(tileSelected) {
                tileSelected.classList.remove("tile-selected");
                tileSelected = null;
            }
        });

        digitsDiv.appendChild(numberDiv);
    }
}

function selectTile() {
    if (this.classList.contains("tile-start")) return;
    
    
    if (tileSelected === this && this.innerText !== "") {
        this.innerText = "";
        this.classList.remove("tile-user", "tile-error");
        let coords = this.id.split("-");
        board[coords[0]][coords[1]] = 0;
        return; 
    }
    
    if (tileSelected) tileSelected.classList.remove("tile-selected");
    tileSelected = this;
    tileSelected.classList.add("tile-selected");
}

function fillTile(tileDOM, r, c, val) {
    if (solution[r][c] == val) {
        tileDOM.innerText = val;
        tileDOM.classList.remove("tile-error");
        tileDOM.classList.add("tile-user");
        board[r][c] = val; 
        checkWin(); 
    } else {
        tileDOM.innerText = val;
        tileDOM.classList.add("tile-error");
    }
}

function handleKeyPress(e) {
    if (!tileSelected) return;

    if (e.key >= "1" && e.key <= "9") {
        let coords = tileSelected.id.split("-");
        let r = parseInt(coords[0]);
        let c = parseInt(coords[1]);
        fillTile(tileSelected, r, c, parseInt(e.key));
    } else if (e.key === "Backspace" || e.key === "Delete") {
        tileSelected.innerText = "";
        tileSelected.classList.remove("tile-user", "tile-error");
        let coords = tileSelected.id.split("-");
        board[coords[0]][coords[1]] = 0;
    }
}


function generateSolution(grid) {
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            if (grid[r][c] === 0) {
                let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
                shuffleArray(nums);
                for (let num of nums) {
                    if (isValid(grid, r, c, num)) {
                        grid[r][c] = num;
                        if (generateSolution(grid)) return true;
                        grid[r][c] = 0;
                    }
                }
                return false;
            }
        }
    }
    return true;
}

function removeNumbers(grid, count) {
    while (count > 0) {
        let r = Math.floor(Math.random() * 9);
        let c = Math.floor(Math.random() * 9);
        if (grid[r][c] !== 0) {
            grid[r][c] = 0;
            count--;
        }
    }
}

function isValid(grid, r, c, num) {
    for (let i = 0; i < 9; i++) {
        if (grid[r][i] === num || grid[i][c] === num) return false;
    }
    let startRow = Math.floor(r / 3) * 3;
    let startCol = Math.floor(c / 3) * 3;
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (grid[startRow + i][startCol + j] === num) return false;
        }
    }
    return true;
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}