let fisrtNum;
let secondNum;
let operator;
const digits = document.querySelectorAll('.digit');
const screen = document.getElementById('screen');

function sum(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "Error: Division by zero";
    }
    return a / b;
}   

function operate(a, b, operator) {
    switch (operator) {
        case '+':
            return sum(a, b);
        case '-':
            return subtract(a, b);
        case '*':
            return multiply(a, b);
        case '/':
            return divide(a, b);
        default:
            return "Error: Invalid operator";
    }
}

function displayDigits() {
    digits.forEach((digit) => {
        digit.addEventListener('click', () => {
            if (screen.textContent === '0') {
                screen.textContent = '';
            }
            screen.textContent += digit.textContent;
            fisrtNum = screen.textContent;
            
        });
    });
}

displayDigits();

console.log(operate(4, 2, '-'));

