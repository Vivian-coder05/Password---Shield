// Target UI Hook Elements
const passwordInput = document.getElementById('passwordInput');
const toggleVisibilityBtn = document.getElementById('toggleVisibilityBtn');
const strengthBar = document.getElementById('strengthBar');
const strengthText = document.getElementById('strengthText');
const generateBtn = document.getElementById('generateBtn');

// Target Requirement Checklist Elements
const reqLength = document.getElementById('reqLength');
const reqUpper = document.getElementById('reqUpper');
const reqNumber = document.getElementById('reqNumber');
const reqSpecial = document.getElementById('reqSpecial');

// 1. Password Strength Scanner Logic
passwordInput.addEventListener('input', () => {
    const pass = passwordInput.value;
    let score = 0;

    // Rule A: Length Check
    if (pass.length >= 12) {
        score++;
        setValid(reqLength, "✔️ At least 12 characters");
    } else {
        setInvalid(reqLength, "❌ At least 12 characters");
    }

    // Rule B: Uppercase Letter Check
    if (/[A-Z]/.test(pass)) {
        score++;
        setValid(reqUpper, "✔️ Includes uppercase letter");
    } else {
        setInvalid(reqUpper, "❌ Includes uppercase letter");
    }

    // Rule C: Number Check
    if (/[0-9]/.test(pass)) {
        score++;
        setValid(reqNumber, "✔️ Includes a number");
    } else {
        setInvalid(reqNumber, "❌ Includes a number");
    }

    // Rule D: Special Character Check
    if (/[!@#$%^&*(),.?":{}|<>_]/.test(pass)) {
        score++;
        setValid(reqSpecial, "✔️ Includes a special char (!@#$)");
    } else {
        setInvalid(reqSpecial, "❌ Includes a special char (!@#$)");
    }

    // Update UI Meter Displays based on calculated score
    updateMeterUI(score, pass.length);
});

// Helpers to switch CSS states
function setValid(element, text) {
    element.textContent = text;
    element.className = 'valid';
}
function setInvalid(element, text) {
    element.textContent = text;
    element.className = 'invalid';
}

// 2. Render UI Updates
function updateMeterUI(score, length) {
    if (length === 0) {
        strengthBar.style.width = "0%";
        strengthText.textContent = "Status: Empty";
        strengthText.style.color = "#9ca3af";
    } else if (score <= 1) {
        strengthBar.style.width = "25%";
        strengthBar.style.background = "#ef4444"; // Red
        strengthText.textContent = "Status: Weak (High Cyber Risk!)";
        strengthText.style.color = "#ef4444";
    } else if (score <= 3) {
        strengthBar.style.width = "60%";
        strengthBar.style.background = "#f59e0b"; // Orange/Yellow
        strengthText.textContent = "Status: Medium (Could be hacked)";
        strengthText.style.color = "#f59e0b";
    } else if (score === 4) {
        strengthBar.style.width = "100%";
        strengthBar.style.background = "#10b981"; // Green
        strengthText.textContent = "Status: Ultra Secure! 🔥";
        strengthText.style.color = "#10b981";
    }
}

// 3. Hide / Show Text Button Interaction
toggleVisibilityBtn.addEventListener('click', () => {
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleVisibilityBtn.textContent = '🔒';
    } else {
        passwordInput.type = 'password';
        toggleVisibilityBtn.textContent = '👁️';
    }
});

// 4. Secure Password Randomizer Generator
generateBtn.addEventListener('click', () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+{}|:<>?-=[]";
    let generatedPassword = "";
    
    // We force loop a 16-character length string
    for (let i = 0; i < 16; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        generatedPassword += chars[randomIndex];
    }
    
    passwordInput.value = generatedPassword;
    // Programmatically dispatch an input trigger to recalculate the rules
    passwordInput.dispatchEvent(new Event('input'));
});