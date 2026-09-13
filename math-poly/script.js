// --- OYUN AYARLARI ---
const GRID_SIZE = 6;
const TOTAL_TILES = 36;
const players = [
    { id: 1, name: "Oyuncu 1", color: "#FF6B6B", pos: 0, element: null },
    { id: 2, name: "Oyuncu 2", color: "#4ECDC4", pos: 0, element: null }
];

let currentPlayerIndex = 0;
let currentQuestionAnswer = 0;
let currentDiceValue = 0;
let isWaiting = false;
let pathCoordinates = [];
let onModalClose = null;
let gameLevel = 'primary';
let isTimerEnabled = false;
let timerInterval = null;

// --- GECE MODU ---
function toggleDarkMode() { 
    document.body.classList.toggle('dark-mode'); 
    const btn = document.getElementById('darkModeBtn');
    const isDark = document.body.classList.contains('dark-mode');
    // Aydınlıkta Ay, Karanlıkta Güneş
    btn.innerText = isDark ? '☀️' : '🌙';
}
function openHelpModal() { document.getElementById('helpModal').style.display = 'flex'; }
function closeHelpModal() { document.getElementById('helpModal').style.display = 'none'; }

// --- BAŞLANGIÇ ---
function startGame(level) {
    gameLevel = level;
    isTimerEnabled = document.getElementById('timerToggle').checked;
    const p1Input = document.getElementById('p1Input').value.trim();
    const p2Input = document.getElementById('p2Input').value.trim();
    if(p1Input) players[0].name = p1Input;
    if(p2Input) players[1].name = p2Input;

    document.getElementById('levelSelection').style.display = 'none';
    const levelName = level === 'primary' ? 'İlkokul' : 'Ortaokul';
    const timerText = isTimerEnabled ? '(Süreli)' : '';
    document.getElementById('levelBadge').innerText = `${levelName} ${timerText}`;
    document.getElementById('p1NameDisplay').innerText = players[0].name;
    document.getElementById('p2NameDisplay').innerText = players[1].name;

    document.getElementById("answerInput").addEventListener("keypress", function(event) {
        if (event.key === "Enter") { event.preventDefault(); checkAnswer(); }
    });

    generateSpiralCoordinates();
    createBoard();
    updateUI();
}

function resetGame() {
    players.forEach(p => p.pos = 0);
    currentPlayerIndex = 0;
    isWaiting = false;
    createBoard();
    updateUI();
    document.getElementById('levelSelection').style.display = 'flex';
}

// --- HARİTA & TAHTA (ORMAN YOLU) ---
function generateSpiralCoordinates() {
    pathCoordinates = [];
    let top = 1, bottom = GRID_SIZE, left = 1, right = GRID_SIZE;
    while (pathCoordinates.length < TOTAL_TILES) {
        for (let c = left; c <= right; c++) if(pathCoordinates.length < TOTAL_TILES) pathCoordinates.push({r: top, c: c});
        top++;
        for (let r = top; r <= bottom; r++) if(pathCoordinates.length < TOTAL_TILES) pathCoordinates.push({r: r, c: right});
        right--;
        for (let c = right; c >= left; c--) if(pathCoordinates.length < TOTAL_TILES) pathCoordinates.push({r: bottom, c: c});
        bottom--;
        for (let r = bottom; r >= top; r--) if(pathCoordinates.length < TOTAL_TILES) pathCoordinates.push({r: r, c: left});
        left++;
    }
}

function createBoard() {
    const board = document.getElementById('board');
    board.innerHTML = '';
    
    // Orman figürleri
    const forestIcons = ['🌲', '🌳', '🌸', '🍄', '🦋', '🦔', '🌿', '🍃', '🐞', '🐝', '🌱'];

    for (let r = 1; r <= GRID_SIZE; r++) {
        for (let c = 1; c <= GRID_SIZE; c++) {
            const tile = document.createElement('div');
            // Koordinat kontrolü
            const pathIndex = pathCoordinates.findIndex(coord => coord.r === r && coord.c === c);

            if (pathIndex !== -1) {
                // Burası YOL (Path)
                tile.className = 'tile path-tile';
                tile.id = `tile-${pathIndex}`;
                if (pathIndex === 0) {
                    tile.classList.add('start'); tile.innerText = "BAŞLA";
                } else if (pathIndex === TOTAL_TILES - 1) {
                    tile.classList.add('finish'); tile.innerHTML = "Final<br>🏆";
                } else {
                    tile.innerText = pathIndex;
                }
            } else {
                // Burası ORMAN (Forest)
                tile.className = 'tile forest-tile';
                // Rastgele ikon
                tile.innerText = forestIcons[Math.floor(Math.random() * forestIcons.length)];
            }

            tile.style.gridRow = r;
            tile.style.gridColumn = c;
            board.appendChild(tile);
        }
    }

    players.forEach(player => {
        const pEl = document.createElement('div');
        pEl.className = 'player';
        pEl.style.backgroundColor = player.color;
        pEl.innerText = player.id;
        board.appendChild(pEl);
        player.element = pEl;
        updatePlayerPosition(player);
    });
}

function updatePlayerPosition(player) {
    if(player.pos >= TOTAL_TILES) player.pos = TOTAL_TILES - 1;
    if(player.pos < 0) player.pos = 0;
    
    const coord = pathCoordinates[player.pos];
    // Piyonları ortalamak için hafif ofset
    const offset = player.id === 1 ? -6 : 6;
    player.element.style.gridRow = coord.r;
    player.element.style.gridColumn = coord.c;
    player.element.style.transform = `translate(${offset}px, ${offset}px)`;
    
    const posText = (player.pos === TOTAL_TILES - 1) ? 'FİNAL 🏆' : player.pos;
    document.getElementById(player.id === 1 ? 'p1Pos' : 'p2Pos').innerText = posText;
}

// --- OYUN MANTIĞI ---
function rollDice() {
    if (isWaiting) return;
    isWaiting = true;
    const diceBox = document.getElementById('diceBox');
    diceBox.classList.add('rolling');
    setTimeout(() => {
        diceBox.classList.remove('rolling');
        currentDiceValue = Math.floor(Math.random() * 6) + 1;
        showMessage("Zar Sonucu", `<div class="large-result">${currentDiceValue}</div>`, () => { movePlayer(); });
    }, 1000);
}

function movePlayer() {
    const player = players[currentPlayerIndex];
    let newPos = player.pos + currentDiceValue;
    if (newPos >= TOTAL_TILES - 1) newPos = TOTAL_TILES - 1;
    player.pos = newPos;
    updatePlayerPosition(player);
    setTimeout(askQuestion, 700);
}

function askQuestion() {
    const player = players[currentPlayerIndex];
    const isBossLevel = (player.pos === TOTAL_TILES - 1);
    let n1, n2, ans, operator, ops;
    if (gameLevel === 'primary') ops = ['+', '-']; else ops = ['x', '÷'];
    operator = ops[Math.floor(Math.random() * ops.length)];

    if (isBossLevel) {
        if (operator === '+') { n1 = rdm(100, 500); n2 = rdm(100, 500); ans = n1 + n2; }
        else if (operator === '-') { n1 = rdm(200, 900); n2 = rdm(50, n1); ans = n1 - n2; }
        else if (operator === 'x') { n1 = rdm(12, 25); n2 = rdm(5, 15); ans = n1 * n2; }
        else { n2 = rdm(5, 20); ans = rdm(10, 50); n1 = n2 * ans; }
        document.getElementById('modalTitle').innerHTML = `🔥 BOSS SORUSU 🔥`;
    } else {
        if(gameLevel === 'primary') {
            if (operator === '+') { n1=rdm(1,30); n2=rdm(1,30); ans=n1+n2; }
            else { n1=rdm(5,30); n2=rdm(1,n1); ans=n1-n2; }
        } else {
            if (operator === 'x') { n1=rdm(3,10); n2=rdm(3,10); ans=n1*n2; }
            else { n2=rdm(2,10); ans=rdm(2,12); n1=n2*ans; }
        }
        document.getElementById('modalTitle').innerText = `${player.name} İçin Soru`;
    }
    currentQuestionAnswer = ans;
    document.getElementById('questionDisplay').innerText = `${n1} ${operator} ${n2} = ?`;
    
    const inputField = document.getElementById('answerInput');
    inputField.value = '';
    const modal = document.getElementById('questionModal');
    modal.style.display = 'flex';
    inputField.focus();

    const timerDisplay = document.getElementById('timerDisplay');
    if (isTimerEnabled) {
        timerDisplay.style.display = 'flex';
        let timeLeft = 60;
        timerDisplay.innerText = timeLeft;
        timerDisplay.style.backgroundColor = getComputedStyle(document.documentElement).getPropertyValue('--primary');
        if (timerInterval) clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            timeLeft--;
            timerDisplay.innerText = timeLeft;
            if(timeLeft <= 10) timerDisplay.style.backgroundColor = '#d63031';
            if (timeLeft <= 0) { clearInterval(timerInterval); handleTimeout(); }
        }, 1000);
    } else { timerDisplay.style.display = 'none'; }
}

function handleTimeout() {
    document.getElementById('questionModal').style.display = 'none';
    const player = players[currentPlayerIndex];
    
    // GERİ GİTME (Süre Dolunca)
    player.pos -= currentDiceValue;
    if (player.pos < 0) player.pos = 0; // 0 altına düşme kontrolü
    updatePlayerPosition(player);

    showMessage("SÜRE DOLDU! ⏳", `<div class="error-msg">Zaman doldu.</div><div class="correct-ans">${currentQuestionAnswer}</div><div class="error-msg">${currentDiceValue} kare geri gidiyorsun!</div>`, nextTurn, "error");
}

function checkAnswer() {
    const input = document.getElementById('answerInput');
    if (!input.value) return;
    const userAns = parseInt(input.value);
    if(timerInterval) clearInterval(timerInterval);
    document.getElementById('questionModal').style.display = 'none';
    const player = players[currentPlayerIndex];
    const isBossLevel = (player.pos === TOTAL_TILES - 1);

    if (userAns === currentQuestionAnswer) {
        if (isBossLevel) {
            showMessage("ŞAMPİYON! 🏆", `<h1 style="color:var(--success)">${player.name} KAZANDI!</h1>`, resetGame, "success");
        } else {
            showMessage("Harika!", `<h2 style="color:var(--success)">Doğru Cevap! 🎉</h2>`, nextTurn, "success");
        }
    } else {
        // GERİ GİTME (Yanlış Cevap)
        player.pos -= currentDiceValue;
        if (player.pos < 0) player.pos = 0; // 0 altına düşme kontrolü
        updatePlayerPosition(player);
        
        showMessage("Yanlış Cevap!", `<div class="error-msg">Hesaplamada Hata Yapmış Olabilirsin<br>Doğrusu :</div><div class="correct-ans">${currentQuestionAnswer}</div><div class="error-msg">Maalesef ${currentDiceValue} kare geri gidiyorsun 😔</div>`, nextTurn, "error");
    }
}

function showMessage(title, htmlContent, callback, type) {
    const card = document.querySelector('#messageModal .modal-card');
    card.className = 'modal-card message-card';
    if (type) card.classList.add(type);
    document.getElementById('msgTitle').innerText = title;
    document.getElementById('msgContent').innerHTML = htmlContent;
    onModalClose = callback;
    document.getElementById('messageModal').style.display = 'flex';
}

function closeMessageModal() {
    document.getElementById('messageModal').style.display = 'none';
    if (onModalClose) { const cb = onModalClose; onModalClose = null; cb(); }
}

function nextTurn() { currentPlayerIndex = (currentPlayerIndex + 1) % players.length; isWaiting = false; updateUI(); }
function updateUI() { const p = players[currentPlayerIndex]; document.getElementById('turnText').innerText = `Sıra: ${p.name}`; document.getElementById('turnColor').style.backgroundColor = p.color; }
function rdm(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }