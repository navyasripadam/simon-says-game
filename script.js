let gameSeq = [];
let userSeq = [];

let started = false;
let level = 0;
let highScoreValue = 0;

let btns = ["yellow", "red", "purple", "green"];

let statusText = document.querySelector("#status");
let levelDisplay = document.querySelector("#levelDisplay");
let highScore = document.querySelector("#highScore");
let body = document.querySelector("body");

let startBtn = document.querySelector("#startBtn");
let restartBtn = document.querySelector("#restartBtn");

// Start game with keypress
document.addEventListener("keypress", function () {
    if (started == false) {
        startGame();
    }
});

// Start game with button
startBtn.addEventListener("click", function () {
    if (started == false) {
        startGame();
    }
});

// Restart game button
restartBtn.addEventListener("click", function () {
    reset();
    statusText.innerText = "Game Reset! Press Start or Any Key";
    levelDisplay.innerText = 0;
});

function startGame() {
    started = true;
    statusText.innerText = "Game Started! Follow the pattern";
    levelUp();
}

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);
}

function levelUp() {
    userSeq = [];
    level++;
    levelDisplay.innerText = level;
    statusText.innerText = `Level ${level} - Watch Carefully`;

    // FIXED: should be *4 not *3
    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`#${randColor}`);

    gameSeq.push(randColor);
    console.log("Game Sequence:", gameSeq);

    setTimeout(() => {
        gameFlash(randBtn);
    }, 400);
}

function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length === gameSeq.length) {
            statusText.innerText = "Correct! Next Level...";
            setTimeout(levelUp, 1000);
        }
    } else {
        statusText.innerHTML = `❌ Game Over! Your Score was <b>${level}</b><br>Press Start or Any Key to Play Again`;

        body.style.backgroundColor = "#7f1d1d";
        body.classList.add("game-over");

        setTimeout(function () {
            body.style.background = "linear-gradient(135deg, #0f172a, #1e293b, #111827)";
            body.classList.remove("game-over");
        }, 400);

        if (level > highScoreValue) {
            highScoreValue = level;
            highScore.innerText = highScoreValue;
        }

        reset();
    }
}

function btnPress() {
    if (!started) return;

    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    console.log("User Sequence:", userSeq);

    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
    levelDisplay.innerText = 0;
}