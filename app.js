// =========================
// Variables
// =========================

let gamseq = [];
let userseq = [];

let btns = ["red", "blue", "orange", "purple"];

let started = false;
let level = 0;

let playerName = "";
let highScore = Number(localStorage.getItem("highScore")) || 0;

const startScreen = document.getElementById("startScreen");
const gameContainer = document.getElementById("gameContainer");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

const playerInput = document.getElementById("playerName");

const welcomeText = document.getElementById("welcomeText");
const levelText = document.getElementById("levelText");

const playerDisplay = document.getElementById("playerDisplay");
const currentScore = document.getElementById("currentScore");
const highScoreDisplay = document.getElementById("highScore");

highScoreDisplay.innerText = highScore;

// =========================
// Start Game
// =========================

startBtn.addEventListener("click", function () {

    playerName = playerInput.value.trim();

    if (playerName === "") {
        alert("Please enter your name.");
        return;
    }

    startScreen.style.display = "none";
    gameContainer.style.display = "flex";

    playerDisplay.innerText = playerName;

    welcomeText.innerHTML = `Welcome, <span style="color:#00f5ff">${playerName}</span> 👋`;

    started = true;

    setTimeout(() => {
        levelup();
    }, 1200);

});

// =========================
// Restart
// =========================

restartBtn.addEventListener("click", function () {

    reset();

    currentScore.innerText = "0";

    levelText.innerText = "Starting...";

    setTimeout(() => {
        started = true;
        levelup();
    }, 1000);

});

// =========================
// Flash Animation
// =========================

function gameFlash(btn){

    btn.classList.add("flash");

    setTimeout(() => {
        btn.classList.remove("flash");
    },300);

}

function userFlash(btn){

    btn.classList.add("userflash");

    setTimeout(() => {
        btn.classList.remove("userflash");
    },200);

}

// =========================
// Next Level
// =========================

function levelup(){

    userseq = [];

    level++;

    currentScore.innerText = level - 1;

    levelText.innerText = `Level ${level}`;

    let random = Math.floor(Math.random()*4);

    let randomColor = btns[random];

    gamseq.push(randomColor);

    let randBtn = document.querySelector("." + randomColor);

    gameFlash(randBtn);

}

// =========================
// Check Answer
// =========================

function checkAnswer(idx){

    if(userseq[idx] === gamseq[idx]){

        if(userseq.length === gamseq.length){

            setTimeout(() => {
                levelup();
            },800);

        }

    }
    else{

        // Wrong animation
        document.body.style.background = "#ff1744";

        setTimeout(()=>{
            document.body.style.background="";
        },300);

        let score = level - 1;

        // High Score
        if(score > highScore){

            highScore = score;

            localStorage.setItem("highScore",highScore);

            highScoreDisplay.innerHTML =
            "🏆 " + highScore;

            alert("🎉 Congratulations " + playerName + "!\nNew High Score : " + highScore);
        }

        currentScore.innerText = score;

        levelText.innerHTML =
        `Game Over 😢<br>
        ${playerName}, Your Score : ${score}<br>
        Click Restart to Play Again`;

        reset();

    }

}

// =========================
// Button Click
// =========================

function btnPress(){

    if(!started)
        return;

    let btn = this;

    userFlash(btn);

    let userColor = btn.getAttribute("id");

    userseq.push(userColor);

    checkAnswer(userseq.length-1);

}

// =========================
// Add Click Event
// =========================

let allBtns = document.querySelectorAll(".btn");

for(let btn of allBtns){

    btn.addEventListener("click",btnPress);

}

// =========================
// Reset Game
// =========================

function reset(){

    started = false;

    gamseq = [];

    userseq = [];

    level = 0;

}

// =========================
// Optional Keyboard Restart
// =========================

document.addEventListener("keypress",function(){

    if(!started){

        started = true;

        levelText.innerText = "Starting...";

        setTimeout(() => {

            levelup();

        },800);

    }

});