// ARRAY of secret words
const words = ["apple", "banana", "mango", "grape", "peach"];

// Maximum attempts
const maxAttempts = 5;

let secretWord;
let attemptsLeft;

// Select random word
function selectRandomWord() {
    return words[Math.floor(Math.random() * words.length)];
}

// Start or restart game
function startGame() {
    secretWord = selectRandomWord();
    attemptsLeft = maxAttempts;

    document.getElementById("message").textContent = "";
    document.getElementById("guessInput").value = "";
    document.getElementById("hint").textContent =
        "Hint: The word starts with '" + secretWord.charAt(0).toUpperCase() + "'";

    document.body.style.background =
        "linear-gradient(270deg, #ff9a9e, #fad0c4, #a1c4fd, #c2e9fb)";
    document.body.style.backgroundSize = "800% 800%";

    console.log("Secret word (for testing):", secretWord);
}

// Handle user guess
function handleGuess() {
    if (attemptsLeft <= 0) return;

    let input = document.getElementById("guessInput").value;
    let guess = input.trim().toLowerCase();

    attemptsLeft--;

    if (guess === secretWord) {
        document.getElementById("message").textContent =
            "🎉 Congratulations! You guessed the secret word!";
        document.body.style.background = "linear-gradient(135deg, #a8ff78, #78ffd6)";
        attemptsLeft = 0;
    } else {
        if (attemptsLeft > 0) {
            document.getElementById("message").textContent =
                "❌ Incorrect guess. You have " + attemptsLeft + " attempts left.";
        } else {
            document.getElementById("message").textContent =
                "💀 Game over! The secret word was '" + secretWord + "'.";
            document.body.style.background = "linear-gradient(135deg, #ff758c, #ff7eb3)";
        }
    }

    document.getElementById("guessInput").value = "";
}

// Event listeners
document.getElementById("submitBtn").addEventListener("click", handleGuess);
document.getElementById("restartBtn").addEventListener("click", startGame);

// Enter key submission
document.getElementById("guessInput").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        handleGuess();
    }
});

// Start game on load
startGame();