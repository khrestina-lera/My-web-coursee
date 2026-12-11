
// PART 1. ASCII-Майстерня

// Піраміда
function pyramid(n) {
    for (let i = 1; i <= n; i++) {
        const spaces = " ".repeat(n - i);
        const blocks = "█".repeat(2 * i - 1);
        console.log(spaces + blocks);
    }
}

// Ялинка
function christmasTree(n) {
    pyramid(n);
    console.log(" ".repeat(n - 1) + "█");
}

// Шахівниця
function chessboard(size) {
    for (let row = 0; row < size; row++) {
        let line = "";

        for (let col = 0; col < size; col++) {
            if ((row + col) % 2 === 0) {
                line += "█";
            } else {
                line += "░";
            }
        }

        console.log(line);
    }
}


// PART 2. Шифр Цезаря

const latinAlphabet = "abcdefghijklmnopqrstuvwxyz";
const ukrainianAlphabet = "абвгґдеєжзийіклмнопрстуфхцчшщьюя";

function encrypt(text, shift) {
    return [...text].map(char => {
        let alphabet = latinAlphabet;
        let isUpperCase = char === char.toUpperCase();

        if (ukrainianAlphabet.includes(char.toLowerCase())) {
            alphabet = ukrainianAlphabet;
        } else if (!latinAlphabet.includes(char.toLowerCase())) {
            return char;
        }

        const lowerChar = char.toLowerCase();
        const index = alphabet.indexOf(lowerChar);
        const newIndex = (index + shift % alphabet.length + alphabet.length) % alphabet.length;

        const result = alphabet[newIndex];

        return isUpperCase ? result.toUpperCase() : result;
    }).join("");
}


// Розшифрування
function decrypt(text, shift) {
    return encrypt(text, -shift);
}


// Злам шифру перебором
function bruteForce(encrypted) {
    for (let shift = 1; shift <= 25; shift++) {
        console.log(`Зсув ${shift}: ${decrypt(encrypted, shift)}`);
    }
}


// PART 3. DEMO

console.log("=== ПІРАМІДА ===");
pyramid(4);

console.log("=== ЯЛИНКА ===");
christmasTree(3);

console.log("=== ШАХІВНИЦЯ ===");
chessboard(4);

console.log("=== ШИФР ЦЕЗАРЯ ===");
console.log(encrypt("Hello, World!", 3));
console.log(encrypt("xyz", 3));
console.log(encrypt("Java Script 101", 13));

console.log("=== РОЗШИФРУВАННЯ ===");
console.log(decrypt("Khoor, Zruog!", 3));
console.log(decrypt("Wnin Fpevcg 101", 13));

console.log("=== BRUTE FORCE ===");
bruteForce("Fdhvdu");

console.log("=== УКРАЇНСЬКА АБЕТКА ===");
console.log(encrypt("Привіт", 1));
console.log(encrypt("яблуко", 2));
console.log(decrypt("Рсгійу", 1));

