let currentLevel = 1;

const maxLevel = 6;
const levelUpBtn = document.getElementById('levelUpBtn');
const levelDisplay = document.getElementById('levelDisplay');

levelUpBtn.addEventListener('click', function() {
    if (currentLevel < maxLevel) {
        currentLevel++;
        levelDisplay.textContent = currentLevel;

        levelDisplay.style.transform = 'scale(1.2)';
        setTimeout(() => {
            levelDisplay.style.transform = 'scale(1)';
        }, 200);
    } else {
        alert('Maximum level reached! 🎉');
    }
});