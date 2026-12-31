const cardData = [
  { id: 1, name: "Apple", picture: "🍎" },
  { id: 2, name: "Banana", picture: "🍌" },
  { id: 3, name: "Grapes", picture: "🍇" },
  { id: 4, name: "Orange", picture: "🍊" },
  { id: 5, name: "Strawberry", picture: "🍓" },
  { id: 6, name: "Watermelon", picture: "🍉" },
  { id: 7, name: "Pineapple", picture: "🍍" },
  { id: 8, name: "Cherry", picture: "🍒" },
];

const flipCardDelay = 3000;

// Duplicate cards
let gameCards = [...cardData, ...cardData];

// Shuffle cards
gameCards.sort(() => Math.random() - 0.5);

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
  back.textContent = card.picture;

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
