
// PART 1: SPLIT BILL

function splitBill(total, people, tipPercent) {
    if (total <= 0) {
        return "Помилка: сума рахунку має бути більшою за 0";
    }

    if (people < 1) {
        return "Помилка: людей має бути щонайменше 1";
    }

    const tip = total * tipPercent / 100;
    const grandTotal = total + tip;
    const perPerson = Math.ceil(grandTotal / people);

    return {
        tip: Number(tip.toFixed(2)),
        grandTotal: Number(grandTotal.toFixed(2)),
        perPerson: perPerson
    };
}

// TESTS
console.log("PART 1: SPLIT BILL");

console.log(splitBill(1000, 4, 10));
console.log(splitBill(847, 3, 15));
console.log(splitBill(500, 1, 0));
console.log(splitBill(1000, 0, 10));
console.log(splitBill(-200, 3, 10));


// PART 2: PASSWORD STRENGTH

function passwordStrength(password) {
    const tips = [];

    const hasLength = password.length >= 8;
    const hasDigit = /[0-9]/.test(password);
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasSymbol = /[!@#$%^&*]/.test(password);

    if (!hasLength) {
        tips.push("Зроби пароль довшим — мінімум 8 символів.");
    }

    if (!hasDigit) {
        tips.push("Додай хоча б одну цифру.");
    }

    if (!hasUppercase) {
        tips.push("Додай хоча б одну велику літеру.");
    }

    if (!hasLowercase) {
        tips.push("Додай хоча б одну малу літеру.");
    }

    if (!hasSymbol) {
        tips.push("Додай спеціальний символ: !@#$%^&*");
    }

    const score = 5 - tips.length;

    let level;

    if (score <= 2) {
        level = "слабкий";
    } else if (score === 3) {
        level = "середній";
    } else {
        level = "надійний";
    }

    return {
        level: level,
        tips: tips
    };
}

// TESTS
console.log("PART 2: PASSWORD STRENGTH");

console.log(passwordStrength("qwerty"));
console.log(passwordStrength("1234"));
console.log(passwordStrength("Korovai42"));
console.log(passwordStrength("Vechir#Kavi2026"));


// PART 3: GENERATE PASSWORD

function generatePassword(length, options = {}) {
    if (length < 4) {
        return "Помилка: мінімальна довжина пароля — 4";
    }

    const useUppercase = options.useUppercase === true;
    const useDigits = options.useDigits === true;
    const useSymbols = options.useSymbols === true;

    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const digits = "0123456789";
    const symbols = "!@#$%^&*";

    let allCharacters = lowercase;
    let password = [];

    if (useUppercase) {
        allCharacters += uppercase;
        password.push(uppercase[Math.floor(Math.random() * uppercase.length)]);
    }

    if (useDigits) {
        allCharacters += digits;
        password.push(digits[Math.floor(Math.random() * digits.length)]);
    }

    if (useSymbols) {
        allCharacters += symbols;
        password.push(symbols[Math.floor(Math.random() * symbols.length)]);
    }

    while (password.length < length) {
        const randomIndex = Math.floor(Math.random() * allCharacters.length);
        password.push(allCharacters[randomIndex]);
    }

    // Shuffle password characters
    for (let i = password.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [password[i], password[j]] = [password[j], password[i]];
    }

    return password.join("");
}

// TESTS
console.log("PART 3: GENERATE PASSWORD");

console.log(generatePassword(8, {
    useUppercase: false,
    useDigits: true,
    useSymbols: false
}));

console.log(generatePassword(12, {
    useUppercase: true,
    useDigits: true,
    useSymbols: true
}));

console.log(generatePassword(3, {
    useUppercase: true,
    useDigits: true,
    useSymbols: true
}));


// BONUS: UNEVEN BILL SPLIT

function splitBillUneven(foodTotal, drinksTotal, people, drinkers, tipPercent) {
    if (foodTotal < 0 || drinksTotal < 0 || people < 1 ||
        drinkers < 0 || drinkers > people || tipPercent < 0) {
        return "Помилка: перевір введені дані";
    }

    if (drinkers === 0 && drinksTotal > 0) {
        return "Помилка: немає людей, які пили напої";
    }

    const total = foodTotal + drinksTotal;
    const tip = total * tipPercent / 100;

    const foodPerPerson = foodTotal / people;
    const drinksPerPerson = drinkers > 0 ? drinksTotal / drinkers : 0;
    const tipPerPerson = tip / people;

    const drinkerPays = Math.ceil(
        foodPerPerson + drinksPerPerson + tipPerPerson
    );

    const nonDrinkerPays = Math.ceil(
        foodPerPerson + tipPerPerson
    );

    return {
        drinkerPays: drinkerPays,
        nonDrinkerPays: nonDrinkerPays
    };
}

// BONUS TEST
console.log("BONUS: UNEVEN BILL SPLIT");

console.log(splitBillUneven(800, 400, 4, 2, 10));

