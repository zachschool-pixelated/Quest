let coins = 0;

const coinDisplay = document.getElementById('coinDisplay');
const increaseBtn = document.getElementById('increaseBtn');
const decreaseBtn = document.getElementById('decreaseBtn');

function updateDisplay() {
    coinDisplay.textContent = coins;

    coinDisplay.style.transform = 'scale(1.1)';
    setTimeout(() => {
        coinDisplay.style.transform = 'scale(1)';
    }, 150);
}

increaseBtn.addEventListener('click', function() {
    coins++;
    updateDisplay();
});

decreaseBtn.addEventListener('click', function() {
    if (coins > 0) {
        coins--;
        updateDisplay();
    } else {
        coinDisplay.style.color = '#dc3545';
        setTimeout(() => {
            coinDisplay.style.color = '#ffc107';
        }, 300);
    }
});