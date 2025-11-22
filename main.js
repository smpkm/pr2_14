// ====== ЗАВДАННЯ 1 ======

const firstRow = 'Slow and steady wins the race';
const secondRow = 'You can say that again';

function countLetter(str, letter) {
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (str.charAt(i).toLowerCase() === letter.toLowerCase()) {
            count++;
        }
    }
    return count;
}

function getRow(firstRow, secondRow) {
    const count1 = countLetter(firstRow, "a");
    const count2 = countLetter(secondRow, "a");
    return count1 > count2 ? firstRow : secondRow;
}

console.log(getRow(firstRow, secondRow));

function interactiveTask1() {
    const row1 = prompt("Введіть перший рядок:");
    const row2 = prompt("Введіть другий рядок:");
    const letter = prompt("Яку букву порахувати?");
    const c1 = countLetter(row1, letter);
    const c2 = countLetter(row2, letter);
    if (c1 > c2) alert("У першому рядку більше букв '" + letter + "': " + row1);
    else if (c2 > c1) alert("У другому рядку більше букв '" + letter + "': " + row2);
    else alert("Кількість однакова!");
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

console.log(formattedPhone('+380664567890'));
console.log(formattedPhone('80971234567'));
console.log(formattedPhone('0671234567'));

function interactivePhone() {
    const input = prompt("Введіть номер телефону:");
    alert(formattedPhone(input));
}
