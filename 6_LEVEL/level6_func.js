const correctDoor = 2;

const doorButtons = document.querySelectorAll('.door-btn');
const resultMessage = document.getElementById('resultMessage');
const restartBtn = document.getElementById('restartBtn');

doorButtons.forEach(button => {
    button.addEventListener('click', function() {
        const selectedDoor = parseInt(this.getAttribute('data-door'));
        checkDoor(selectedDoor);
    });
});

function checkDoor(doorNumber) {
    // Clear previous result
    resultMessage.style.display = 'none';

    if (doorNumber === correctDoor) {
        resultMessage.className = 'message success-msg';
        resultMessage.innerHTML = '🎉 Congratulations! You found the correct door!<br>Quest Complete! 🏆';
        resultMessage.style.display = 'block';
    } else {
        resultMessage.className = 'message error-msg';
        resultMessage.innerHTML = '❌ Wrong door! Try again!<br>Hint: The correct door is not Door ' + doorNumber + '.';
        resultMessage.style.display = 'block';
    }

    restartBtn.style.display = 'inline-block';

    doorButtons.forEach(btn => {
        btn.disabled = true;
        btn.style.opacity = '0.6';
    });
}
// Restart button
restartBtn.addEventListener('click', function() {
    window.location.href = '../1_LEVEL/level1.html';
});