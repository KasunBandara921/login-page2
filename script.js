const form = document.getElementById('login-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('email-error');
const passwordError = document.getElementById('password-error');

function clearErrors() {
    emailError.textContent = '';
    passwordError.textContent = '';
}

function validateEmail(value) {
    if (!value) return 'Email is required';
    // Basic email pattern
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!pattern.test(value)) return 'Enter a valid email';
    return '';
}

function validatePassword(value) {
    if (!value) return 'Password is required';
    if (value.length < 6) return 'Must be at least 6 characters';
    return '';
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const remember = document.getElementById('remember').checked;

    const emailMsg = validateEmail(email);
    const passwordMsg = validatePassword(password);

    if (emailMsg) emailError.textContent = emailMsg;
    if (passwordMsg) passwordError.textContent = passwordMsg;

    if (emailMsg || passwordMsg) return;

    // Demo: pretend authentication succeeds
    // Replace with real request to your backend
    setTimeout(() => {
        alert(`Signed in as ${email}${remember ? ' (remembered)' : ''}`);
        form.reset();
    }, 300);
});

// Realtime validation UX
emailInput.addEventListener('input', () => {
    emailError.textContent = '';
});
passwordInput.addEventListener('input', () => {
    passwordError.textContent = '';
});


