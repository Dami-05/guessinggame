var maxAttempts = 0;
var remaining = 0;
var maxRange;
var guessNumber;
var maxGuesses;
var MaX = 0;


function disable() {
    document.getElementById("startButton").disabled = false;
}

function generateNum(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function startGame() {
    var selected = document.querySelector('input[name="range"]:checked');
    if (selected) {
        var range = parseInt(selected.value);
        guessNumber = generateNum(1, range);
        if (range === 10) {
            maxAttempts = 3;
        } else if (range === 100) {
            maxAttempts = 7;
        } else if (range === 1000) {
            maxAttempts = 10;
        }
        remaining = maxAttempts;
        document.getElementById('rangepage').style.display = 'none';
        document.getElementById('secondBox').style.display = 'block';
        document.getElementById('max').textContent = range;
        document.getElementById('numberofguesses').textContent = maxAttempts;
    }
}

function updateGuessListing() {
    document.getElementById('numberofguesses').textContent = maxGuesses;
}

function updateGuessList(guess) {
    var span = document.createElement('span');
    span.textContent = guess + ", ";
    document.getElementById('guesslist').appendChild(span);
}

function gameOver(message) {

    if (!alert(message + "\nselect okay to play again")) { window.location.reload(); }
}

document.getElementById('startButton').addEventListener('click', function () {
    startGame();
    maxGuesses = maxAttempts;
    updateGuessListing();
});

document.getElementById('check').addEventListener('click', function () {
    var guess = parseInt(document.getElementById('input').value);
    MaX = parseInt(document.getElementById('max').textContent);
    if (guess < 1) {
        alert('out of range, please select within range');
        return;
    }

    if (guess > MaX) {
        alert('out of range, please select within range');
        return;
    }

    if (isNaN(guess)) {
        alert('Please enter a valid number.');
        return;
    }
    updateGuessList(guess);

    if (guess === guessNumber) {
        gameOver('CONGRATULATIONS');
    } else {
        maxGuesses--;
        updateGuessListing();
        if (maxGuesses === 0) {
            gameOver('No more guesses left');
        } else if (guess < guessNumber) {
            alert('Too low,Try again');
        } else if (guess > guessNumber) {
            alert('Too high,Try again!');
        }
    }
});