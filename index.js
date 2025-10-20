let fisrtNum='';
let secondNum='';
let operator = '';
let result = '';
const digits = document.querySelectorAll('.digit');
const screen = document.getElementById('screen');
const operators = document.querySelectorAll('.operator');
const equal = document.getElementById('equal');
const clear = document.querySelector('.clear');
const past = document.getElementById('past')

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

function porcentaje(a, b){
    return (a*b) / 100;
}

function operate(a, b, operator) {
    console.log(`firsNum: ${a}   secondNum:${b} operator:${operator}`)
    switch (operator) {
        case '+':
            return sum(a, b);
        case '−':
            return subtract(a, b);
        case '×':
            return multiply(a, b);
        case '÷':
            return divide(a, b);
        case '%':
            return porcentaje(a, b);
        default:
            return "Error: Invalid operator";
    }
}

function displayDigits() {
    let acu= '';
    digits.forEach((digit) => {
        digit.addEventListener('click', () => {
            
            if (screen.textContent === '0') {
                screen.textContent = '';
            }
            screen.textContent += digit.textContent;
            console.log("operacion especial: " + operator)
            // operator === '' ? fisrtNum += digit.textContent : secondNum += digit.textContent;
            if(operator === '' && result === ''){
                fisrtNum += digit.textContent
            }else {
                secondNum += digit.textContent;
            }
            
        });
    });
}

function displayOpertaros() {
    operators.forEach((op) => {
        op.addEventListener('click', () => {
            if(operator!==''){
                getResult();
            }
            operator=op.textContent;
            screen.textContent+= op.textContent;
        })
    })
}

clear.addEventListener('click', () => {
    fisrtNum = '';
    secondNum = '';
    result = '';
    operator = '';
    screen.textContent = '';
    past.textContent = '';
})

equal.addEventListener('click', () => {
   getResult(); 
}
);

function getResult(){
    past.textContent = `${fisrtNum}  ${operator}  ${secondNum}`
    if (operator && secondNum) {
        result = operate(parseFloat(fisrtNum), parseFloat(secondNum), operator);
        screen.textContent = result;
        fisrtNum = result;

    }
    operator='';
    secondNum='';
}


displayDigits();
displayOpertaros();

console.log(operate(4, 2, '-'));

