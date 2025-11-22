// ====== ЗАВДАННЯ 1 ======

function countLetter(str, letter) {
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (str.charAt(i).toLowerCase() === letter.toLowerCase()) {
            count++;
        }
    }
    return count;
}

function runTask1() {
    const row1 = document.getElementById("row1").value;
    const row2 = document.getElementById("row2").value;
    const letter = document.getElementById("letter").value;

    if (!letter || letter.length !== 1) {
        document.getElementById("result1").innerText = "Введіть одну букву!";
        return;
    }

    const c1 = countLetter(row1, letter);
    const c2 = countLetter(row2, letter);

    if (c1 > c2) {
        document.getElementById("result1").innerText =
            `Більше букв '${letter}' у першому рядку:\n${row1}`;
    } else if (c2 > c1) {
        document.getElementById("result1").innerText =
            `Більше букв '${letter}' у другому рядку:\n${row2}`;
    } else {
        document.getElementById("result1").innerText = "Кількість однакова.";
    }
}



// ====== ЗАВДАННЯ 2 ======

function formattedPhone(phone) {
    phone = phone.replace(/\D/g, '');

    if (phone.length === 12 && phone.startsWith('380')) {
        let code = phone.slice(2, 5);
        let p1 = phone.slice(5, 8);
        let p2 = phone.slice(8, 10);
        let p3 = phone.slice(10, 12);
        return `+38 (${code}) ${p1}-${p2}-${p3}`;
    }

    if (phone.length === 11 && phone.startsWith('80')) {
        let code = phone.slice(2, 5);
        let p1 = phone.slice(5, 8);
        let p2 = phone.slice(8, 10);
        let p3 = phone.slice(10, 12);
        return `+38 (${code}) ${p1}-${p2}-${p3}`;
    }

    if (phone.length === 10 && phone.startsWith('0')) {
        let code = phone.slice(1, 4);
        let p1 = phone.slice(4, 7);
        let p2 = phone.slice(7, 9);
        let p3 = phone.slice(9, 11);
        return `+38 (${code}) ${p1}-${p2}-${p3}`;
    }

    return "Неправильний формат номера!";
}

function runPhone() {
    const input = document.getElementById("phoneInput").value.trim();
    const result = formattedPhone(input);
    document.getElementById("result2").innerText = result;
}
