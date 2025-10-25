let numberToGuess;
let triesLeft;
let hasWon = false;

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const message = document.getElementById("message");
const triesLeftText = document.getElementById("triesLeft");
const playAgainBtn = document.getElementById("playAgainBtn");

// 🎮 Initialize game
function startGame() {
    numberToGuess = Math.floor(Math.random() * 100) + 1;
    triesLeft = 10;
    hasWon = false;
    message.textContent = "";
    guessInput.value = "";
    triesLeftText.textContent = triesLeft;
    playAgainBtn.style.display = "none";
    guessBtn.disabled = false;
}

guessBtn.addEventListener("click", () => {
    const guess = parseInt(guessInput.value);
    if (isNaN(guess) || guess < 1 || guess > 300) {
        message.textContent = "❌ Please enter a number between 1 to 300!";
        return;
    }

    triesLeft--;
    triesLeftText.textContent = triesLeft;

    if (guess === numberToGuess) {
        message.textContent = `🎉 Congratulations! You guessed the number in ${10 - triesLeft} tries!`;
        hasWon = true;
        endGame();
    } else if (guess < numberToGuess) {
        message.textContent = "📉 Too low!";
    } else {
        message.textContent = "📈 Too high!";
    }

    if (triesLeft === 0 && !hasWon) {
        message.textContent = `😢 You lost! The number was ${numberToGuess}.`;
        endGame();
    }

    guessInput.value = "";
});

function endGame() {
    guessBtn.disabled = true;
    playAgainBtn.style.display = "inline-block";
}

playAgainBtn.addEventListener("click", startGame);

// Start the game on page load
startGame();
