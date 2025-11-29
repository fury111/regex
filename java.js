document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    validateForm();
});

function validateForm() {
    clearErrors();

    // 1. Name validation (letters only)
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    
    if (!/^[A-Za-z]+$/.test(firstName)) {
        showError('firstNameError', 'First name: only letters allowed');
        return;
    }
    
    if (!/^[A-Za-z]+$/.test(lastName)) {
        showError('lastNameError', 'Last name: only letters allowed');
        return;
    }

    // 2. Birth date validation (at least 13 years old)
    const birthDate = new Date(document.getElementById('birthDate').value);
    const today = new Date();
    const minAge = new Date(today.getFullYear() - 13, today.getMonth(), today.getDate());
    
    if (birthDate > minAge) {
        showError('birthDateError', 'Must be at least 13 years old');
        return;
    }

    // 3. Email validation with regex
    const email = document.getElementById('email').value;
    if (!/^\S+@\S+\.\S+$/.test(email)) {
        showError('emailError', 'Invalid email format');
        return;
    }

    // 4. Email confirmation
    if (email !== document.getElementById('confirmEmail').value) {
        showError('confirmEmailError', 'Emails do not match');
        return;
    }

    // 5. Password validation
    const password = document.getElementById('password').value;
    
    // Start with capital
    if (!/^[A-Z]/.test(password)) {
        showError('passwordError', 'Must start with capital letter');
        return;
    }
    
    // At least 2 numbers
    if ((password.match(/\d/g) || []).length < 2) {
        showError('passwordError', 'Need at least 2 numbers');
        return;
    }
    
    // At least 1 special character
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
        showError('passwordError', 'Need at least 1 special character');
        return;
    }
    
    // Length 8-32
    if (password.length < 8 || password.length > 32) {
        showError('passwordError', 'Password must be 8-32 characters');
        return;
    }

    // Password confirmation
    if (password !== document.getElementById('confirmPassword').value) {
        showError('confirmPasswordError', 'Passwords do not match');
        return;
    }

    // 6. Mobile validation (10 digits)
    const mobile = document.getElementById('mobile').value;
    if (!/^\d{10}$/.test(mobile)) {
        showError('mobileError', 'Mobile must be 10 digits');
        return;
    }

    alert('Registration Successful!');
    document.getElementById('registrationForm').reset();
}

function showError(elementId, message) {
    document.getElementById(elementId).textContent = message;
}

function clearErrors() {
    const errors = document.querySelectorAll('.error');
    errors.forEach(error => error.textContent = '');
}