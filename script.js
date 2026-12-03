
const emojis = ["🍎", "🍌", "🍇", "🍓", "🍊", "🍉", "🥝", "🍒"];

let cards = [...emojis, ...emojis];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matchedPairs = 0;
let seconds = 0;
let timerInterval = null;

const gameBoard = document.getElementById("gameBoard");
const movesDisplay = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");
const message = document.getElementById("message");

function shuffleCards() {
    cards.sort(() => Math.random() - 0.5);
}

function startTimer() {
    if (timerInterval) return;

    timerInterval = setInterval(() => {
        seconds++;

        const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
        const secs = String(seconds % 60).padStart(2, "0");

        timerDisplay.textContent = `${mins}:${secs}`;
    }, 1000);
}

function createBoard() {
    gameBoard.innerHTML = "";

    shuffleCards();

    cards.forEach((emoji) => {
        const card = document.createElement("div");

        card.classList.add("card");
        card.textContent = "❓";
        card.dataset.emoji = emoji;

        card.addEventListener("click", () => flipCard(card));

        gameBoard.appendChild(card);
    });
}

function flipCard(card) {
    if (lockBoard || card.classList.contains("matched") ||
        card === firstCard) return;

    startTimer();

    card.textContent = card.dataset.emoji;

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    moves++;

    movesDisplay.textContent = moves;

    checkMatch();
}

function checkMatch() {
    if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matchedPairs++;
        resetTurn();

        if (matchedPairs === emojis.length) {
            clearInterval(timerInterval);
            message.textContent = "🎉 Congratulations! You won!";
        }
    } else {
        lockBoard = true;

        setTimeout(() => {
            firstCard.textContent = "❓";
            secondCard.textContent = "❓";

            resetTurn();
        }, 800);
    }
}

function resetTurn() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

function restartGame() {
    clearInterval(timerInterval);
    timerInterval = null;

    moves = 0;
    matchedPairs = 0;
    seconds = 0;

    firstCard = null;
    secondCard = null;
    lockBoard = false;

    movesDisplay.textContent = "0";
    timerDisplay.textContent = "00:00";
    message.textContent = "";

    createBoard();
}

document.getElementById("restartBtn")
    .addEventListener("click", restartGame);

createBoard();
