const flipCardDelay = 1000;

// Select elements
const cardGrid = document.querySelector(".card-grid");
const timerDisplay = document.querySelector("#timer");
const counterDisplay = document.querySelector("#counter");

// Variables
let revealedCards = 0;
let flippedCards = [];
let timerStarted = false;
let startTime;
let timerInterval;

// Timer function
function startTimer() {
  if (timerStarted) return;

  timerStarted = true;
  startTime = Date.now();

  timerInterval = setInterval(() => {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);

    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;

    timerDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }, 1000);
}

// Generate cards
function renderCards(gameCards) {
  gameCards.forEach((card) => {
    const button = document.createElement("button");

    button.classList.add("card");
    button.type = "button";
    button.dataset.id = card.id;

    const front = document.createElement("div");
    front.classList.add("card-front");
    front.textContent = "?";

    const back = document.createElement("div");
    back.classList.add("card-back");

    const image = document.createElement("img");
    image.src = card.image;
    image.alt = card.name;
    back.appendChild(image);

    button.appendChild(front);
    button.appendChild(back);

    // Card click event
    button.addEventListener("click", function () {
      if (button.classList.contains("show")) return;

      if (flippedCards.length === 2) return;

      startTimer();

      button.classList.add("show");

      flippedCards.push(button);

      if (flippedCards.length === 2) {
        const [firstCard, secondCard] = flippedCards;

        // Check whether cards match
        if (firstCard.dataset.id === secondCard.dataset.id) {
          // Matching cards stay revealed
          flippedCards = [];
          revealedCards++;
          counterDisplay.textContent = revealedCards;
        } else {
          // Non-matching cards flip back after 3 seconds
          setTimeout(() => {
            firstCard.classList.remove("show");
            secondCard.classList.remove("show");

            flippedCards = [];
          }, flipCardDelay);
        }
      }
    });

    cardGrid.appendChild(button);
  });
}

// Fetch cards from the backend, build the grid and render it
async function loadCards() {
  try {
    const response = await fetch("/cards");

    if (!response.ok) {
      throw new Error(`Server responded with status ${response.status}`);
    }

    const cards = await response.json();

    // Duplicate cards
    let gameCards = [...cards, ...cards];

    // Shuffle cards
    gameCards.sort(() => Math.random() - 0.5);

    renderCards(gameCards);
  } catch (error) {
    console.error("Failed to load cards:", error);
  }
}

loadCards();
