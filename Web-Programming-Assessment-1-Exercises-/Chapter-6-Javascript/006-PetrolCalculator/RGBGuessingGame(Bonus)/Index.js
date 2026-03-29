let lives;
let score;
let correctColor;

function getRandomColor() {
    // returns a random RGB string
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return "rgb(" + r + ", " + g + ", " + b + ")";
}

function startGame() {
    lives = 3;
    score = 0;
    document.getElementById("lives").innerText = "Lives: " + lives;
    document.getElementById("score").innerText = "Score: " + score;
    document.getElementById("message").innerText = "";

    generateNewRound();
}

function generateNewRound() {
    // Pick 3 random colors
    let boxes = document.getElementsByClassName("box");
    let colors = [getRandomColor(), getRandomColor(), getRandomColor()];

    // Pick one random box to be correct
    let correctIndex = Math.floor(Math.random() * 3);
    correctColor = colors[correctIndex];

    // Assign colors to boxes
    for (let i = 0; i < 3; i++) {
        boxes[i].style.backgroundColor = colors[i];
    }

    // Show the correct RGB value
    document.getElementById("rgbText").innerText = correctColor;
}

function checkAnswer(box) {
    if (lives === 0) return; // game over

    if (box.style.backgroundColor === correctColor) {
        score++;
        document.getElementById("score").innerText = "Score: " + score;
        document.getElementById("message").innerText = "Correct!";
        generateNewRound(); // new round
    } else {
        lives--;
        document.getElementById("lives").innerText = "Lives: " + lives;
        if (lives === 0) {
            document.getElementById("message").innerText = "Game Over! Your score: " + score;
        } else {
            document.getElementById("message").innerText = "Try Again!";
        }
    }
}

// start the game automatically
startGame();