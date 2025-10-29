// SentinelPass - Générateur de mot de passe sécurisé

// Caractères disponibles
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()_+-=[]{}|;:,.<>?';

// Caractères similaires à exclure
const SIMILAR_CHARS = 'il1Lo0O';

// Éléments DOM
const passwordField = document.getElementById('passwordField');
const copyBtn = document.getElementById('copyBtn');
const generateBtn = document.getElementById('generateBtn');
const lengthSlider = document.getElementById('lengthSlider');
const lengthValue = document.getElementById('lengthValue');
const sliderTrack = document.getElementById('sliderTrack');
const sliderThumb = document.getElementById('sliderThumb');
const strengthBar = document.getElementById('strengthBar');
const strengthText = document.getElementById('strengthText');
const toast = document.getElementById('toast');

// Toggles
const uppercaseToggle = document.getElementById('uppercaseToggle');
const lowercaseToggle = document.getElementById('lowercaseToggle');
const numbersToggle = document.getElementById('numbersToggle');
const symbolsToggle = document.getElementById('symbolsToggle');
const excludeSimilarToggle = document.getElementById('excludeSimilarToggle');

// État de l'application
let currentPassword = '';

/**
 * Génère un mot de passe sécurisé basé sur les options sélectionnées
 */
function generatePassword() {
    const length = parseInt(lengthSlider.value);
    const useUppercase = uppercaseToggle.checked;
    const useLowercase = lowercaseToggle.checked;
    const useNumbers = numbersToggle.checked;
    const useSymbols = symbolsToggle.checked;
    const excludeSimilar = excludeSimilarToggle.checked;

    // Vérifier qu'au moins une option est sélectionnée
    if (!useUppercase && !useLowercase && !useNumbers && !useSymbols) {
        showToast('⚠️ Sélectionnez au moins un type de caractère !', 'warning');
        return;
    }

    // Construire l'ensemble de caractères
    let charset = '';
    let requiredChars = [];

    if (useUppercase) {
        const chars = excludeSimilar ? removeChars(UPPERCASE, SIMILAR_CHARS) : UPPERCASE;
        charset += chars;
        requiredChars.push(chars[Math.floor(Math.random() * chars.length)]);
    }

    if (useLowercase) {
        const chars = excludeSimilar ? removeChars(LOWERCASE, SIMILAR_CHARS) : LOWERCASE;
        charset += chars;
        requiredChars.push(chars[Math.floor(Math.random() * chars.length)]);
    }

    if (useNumbers) {
        const chars = excludeSimilar ? removeChars(NUMBERS, SIMILAR_CHARS) : NUMBERS;
        charset += chars;
        requiredChars.push(chars[Math.floor(Math.random() * chars.length)]);
    }

    if (useSymbols) {
        charset += SYMBOLS;
        requiredChars.push(SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]);
    }

    // Générer le mot de passe
    let password = '';
    
    // Ajouter d'abord les caractères requis pour garantir la présence de chaque type
    for (let i = 0; i < requiredChars.length && i < length; i++) {
        password += requiredChars[i];
    }

    // Compléter avec des caractères aléatoires
    for (let i = password.length; i < length; i++) {
        password += charset[Math.floor(Math.random() * charset.length)];
    }

    // Mélanger le mot de passe pour éviter un pattern prévisible
    password = shuffleString(password);

    currentPassword = password;
    passwordField.value = password;
    
    // Mettre à jour la force du mot de passe
    updatePasswordStrength(password);
}

/**
 * Retire les caractères similaires d'une chaîne
 */
function removeChars(str, charsToRemove) {
    return str.split('').filter(char => !charsToRemove.includes(char)).join('');
}

/**
 * Mélange les caractères d'une chaîne (algorithme Fisher-Yates)
 */
function shuffleString(str) {
    const arr = str.split('');
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.join('');
}

/**
 * Calcule et affiche la force du mot de passe
 */
function updatePasswordStrength(password) {
    let strength = 0;
    let strengthLevel = '';
    let color = '';

    // Longueur
    if (password.length >= 8) strength += 20;
    if (password.length >= 12) strength += 20;
    if (password.length >= 16) strength += 10;
    if (password.length >= 20) strength += 10;

    // Diversité des caractères
    if (/[a-z]/.test(password)) strength += 10;
    if (/[A-Z]/.test(password)) strength += 10;
    if (/[0-9]/.test(password)) strength += 10;
    if (/[^a-zA-Z0-9]/.test(password)) strength += 10;

    // Bonus pour la complexité
    const uniqueChars = new Set(password.split('')).size;
    if (uniqueChars >= password.length * 0.6) strength += 10;

    // Déterminer le niveau de force
    if (strength < 30) {
        strengthLevel = 'Très faible';
        color = 'bg-red-500';
    } else if (strength < 50) {
        strengthLevel = 'Faible';
        color = 'bg-orange-500';
    } else if (strength < 70) {
        strengthLevel = 'Moyenne';
        color = 'bg-yellow-500';
    } else if (strength < 90) {
        strengthLevel = 'Forte';
        color = 'bg-lime-500';
    } else {
        strengthLevel = 'Très forte';
        color = 'bg-green-500';
    }

    // Mettre à jour l'interface
    strengthBar.style.width = `${strength}%`;
    strengthBar.className = `h-full rounded-full ${color} transition-all duration-300`;
    strengthText.innerHTML = `Force: <span class="font-semibold">${strengthLevel}</span>`;
}

/**
 * Copie le mot de passe dans le presse-papier
 */
async function copyToClipboard() {
    try {
        await navigator.clipboard.writeText(currentPassword);
        showToast('✓ Mot de passe copié !', 'success');
    } catch (err) {
        // Fallback pour les navigateurs plus anciens
        passwordField.select();
        document.execCommand('copy');
        showToast('✓ Mot de passe copié !', 'success');
    }
}

/**
 * Affiche une notification toast
 */
function showToast(message, type = 'success') {
    const bgColor = type === 'success' ? 'bg-green-500' : 'bg-orange-500';
    toast.className = `fixed bottom-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300`;
    toast.textContent = message;
    
    // Afficher le toast
    setTimeout(() => {
        toast.classList.remove('translate-y-20', 'opacity-0');
        toast.classList.add('translate-y-0', 'opacity-100');
    }, 10);

    // Masquer le toast après 2 secondes
    setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
        toast.classList.remove('translate-y-0', 'opacity-100');
    }, 2000);
}

/**
 * Met à jour la position du slider
 */
function updateSlider() {
    const value = lengthSlider.value;
    const min = lengthSlider.min;
    const max = lengthSlider.max;
    const percentage = ((value - min) / (max - min)) * 100;

    lengthValue.textContent = value;
    sliderTrack.style.width = `${percentage}%`;
    sliderThumb.style.left = `${percentage}%`;
}

/**
 * Met à jour la couleur de fond des toggles
 */
function updateToggleStyles() {
    const toggles = [
        { input: uppercaseToggle, label: uppercaseToggle.parentElement },
        { input: lowercaseToggle, label: lowercaseToggle.parentElement },
        { input: numbersToggle, label: numbersToggle.parentElement },
        { input: symbolsToggle, label: symbolsToggle.parentElement },
        { input: excludeSimilarToggle, label: excludeSimilarToggle.parentElement }
    ];

    toggles.forEach(({ input, label }) => {
        if (input.checked) {
            label.classList.add('bg-primary');
            label.classList.remove('bg-slate-300', 'dark:bg-border-dark');
        } else {
            label.classList.remove('bg-primary');
            label.classList.add('bg-slate-300', 'dark:bg-border-dark');
        }
    });
}

// Event Listeners
generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyToClipboard);
lengthSlider.addEventListener('input', () => {
    updateSlider();
    generatePassword();
});

// Écouter les changements sur les toggles
[uppercaseToggle, lowercaseToggle, numbersToggle, symbolsToggle, excludeSimilarToggle].forEach(toggle => {
    toggle.addEventListener('change', () => {
        updateToggleStyles();
        generatePassword();
    });
});

// Permettre de copier en cliquant sur le champ de mot de passe
passwordField.addEventListener('click', copyToClipboard);

// Initialisation
updateSlider();
updateToggleStyles();
generatePassword();

