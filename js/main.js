// ======================================================
// ELEMENTS
// ======================================================

const dealerCardsEl = document.getElementById("dealerCards");
const playerCardsEl = document.getElementById("playerCards");

const dealerScoreEl = document.getElementById("dealerScore");
const playerScoreEl = document.getElementById("playerScore");

const gameStatusEl = document.getElementById("gameStatus");

const startBtn = document.getElementById("startBtn");
const hitBtn = document.getElementById("hitBtn");
const standBtn = document.getElementById("standBtn");
const restartBtn = document.getElementById("restartBtn");

// ======================================================
// CARD DATA
// ======================================================

const suits = ["Spade", "Clover", "Diamond", "Hearts"];

const ranks = [
  "Ace",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "Jack",
  "Queen",
  "King",
];

// ======================================================
// GAME STATE
// ======================================================

let deck = [];

let playerHand = [];
let dealerHand = [];

let gameStarted = false;
let gameOver = false;

// ======================================================
// CREATE DECK
// ======================================================

function createDeck() {
  deck = [];

  for (let suit of suits) {
    for (let rank of ranks) {
      deck.push({
        suit,
        rank,
        image: `assets/images/cards/${suit}_${rank}.png`,
      });
    }
  }
}

// ======================================================
// SHUFFLE
// ======================================================

function shuffleDeck() {
  for (let i = deck.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(
      Math.random() * (i + 1)
    );

    [deck[i], deck[randomIndex]] = [
      deck[randomIndex],
      deck[i],
    ];
  }
}

// ======================================================
// DRAW CARD
// ======================================================

function drawCard() {
  return deck.pop();
}

// ======================================================
// VALUE
// ======================================================

function getCardValue(card) {
  if (card.rank === "Ace") return 11;

  if (
    card.rank === "King" ||
    card.rank === "Queen" ||
    card.rank === "Jack"
  ) {
    return 10;
  }

  return Number(card.rank);
}

// ======================================================
// SCORE
// ======================================================

function calculateScore(hand) {
  let total = 0;
  let aceCount = 0;

  for (let card of hand) {
    total += getCardValue(card);

    if (card.rank === "Ace") {
      aceCount++;
    }
  }

  while (total > 21 && aceCount > 0) {
    total -= 10;
    aceCount--;
  }

  return total;
}

// ======================================================
// RENDER
// ======================================================

function renderCards() {
  dealerCardsEl.innerHTML = "";
  playerCardsEl.innerHTML = "";

  // DEALER

  dealerHand.forEach((card, index) => {
    const img = document.createElement("img");

    img.classList.add("playing-card");

    if (
      index === 0 &&
      !gameOver
    ) {
      img.src =
        "assets/images/backcard/Cardback_2.png";
    } else {
      img.src = card.image;
    }

    dealerCardsEl.appendChild(img);
  });

  // PLAYER

  playerHand.forEach((card) => {
    const img = document.createElement("img");

    img.classList.add("playing-card");

    img.src = card.image;

    playerCardsEl.appendChild(img);
  });

  updateScores();
}

// ======================================================
// SCORE DISPLAY
// ======================================================

function updateScores() {
  playerScoreEl.textContent =
    "Score: " +
    calculateScore(playerHand);

  if (gameOver) {
    dealerScoreEl.textContent =
      "Score: " +
      calculateScore(dealerHand);
  } else {
    dealerScoreEl.textContent =
      "Score: ?";
  }
}

// ======================================================
// START
// ======================================================

function startGame() {
  createDeck();
  shuffleDeck();

  playerHand = [];
  dealerHand = [];

  gameStarted = true;
  gameOver = false;

  playerHand.push(drawCard());
  playerHand.push(drawCard());

  dealerHand.push(drawCard());
  dealerHand.push(drawCard());

  gameStatusEl.textContent =
    "Your Turn";

  renderCards();

  checkBlackjack();
}

// ======================================================
// BLACKJACK
// ======================================================

function checkBlackjack() {
  const playerScore =
    calculateScore(playerHand);

  if (playerScore === 21) {
    gameStatusEl.textContent =
      "BLACKJACK!";

    gameOver = true;

    renderCards();
  }
}

// ======================================================
// HIT
// ======================================================

function hit() {
  if (!gameStarted) return;
  if (gameOver) return;

  playerHand.push(drawCard());

  renderCards();

  const score =
    calculateScore(playerHand);

  if (score > 21) {
    gameStatusEl.textContent =
      "BUST!";

    gameOver = true;

    renderCards();
  }
}

// ======================================================
// STAND
// ======================================================

function stand() {
  if (!gameStarted) return;
  if (gameOver) return;

  dealerTurn();
}

// ======================================================
// DEALER AI
// ======================================================

function dealerTurn() {
  while (
    calculateScore(dealerHand) < 17
  ) {
    dealerHand.push(drawCard());
  }

  determineWinner();
}

// ======================================================
// RESULT
// ======================================================

function determineWinner() {
  const playerScore =
    calculateScore(playerHand);

  const dealerScore =
    calculateScore(dealerHand);

  gameOver = true;

  if (dealerScore > 21) {
    gameStatusEl.textContent =
      "You Win!";
  } else if (
    playerScore > dealerScore
  ) {
    gameStatusEl.textContent =
      "You Win!";
  } else if (
    dealerScore > playerScore
  ) {
    gameStatusEl.textContent =
      "Dealer Wins!";
  } else {
    gameStatusEl.textContent =
      "Push!";
  }

  renderCards();
}

// ======================================================
// RESTART
// ======================================================

function restartGame() {
  startGame();
}

// ======================================================
// EVENTS
// ======================================================

startBtn.addEventListener(
  "click",
  startGame
);

hitBtn.addEventListener(
  "click",
  hit
);

standBtn.addEventListener(
  "click",
  stand
);

restartBtn.addEventListener(
  "click",
  restartGame
);