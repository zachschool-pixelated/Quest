const nameForm = document.getElementById('nameForm');
const nameInput = document.getElementById('nameInput');
const errorMessage = document.getElementById('errorMessage');
const successMessage = document.getElementById('successMessage');
const userName = document.getElementById('userName');

nameForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    errorMessage.style.display = 'none';
    successMessage.style.display = 'none';

    const name = nameInput.value.trim();

    if (name === '') {
        errorMessage.style.display = 'block';
    } else {
        userName.textContent = name;
        successMessage.style.display = 'block';
    }
});