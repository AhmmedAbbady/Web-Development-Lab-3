// Calculator logic
const display = document.getElementById('display');
let firstOperand = '';
let operator = '';
let waitingForSecondOperand = false;

function updateDisplay(value) {
    display.textContent = value;
}

function inputNumber(num) {
    if (waitingForSecondOperand) {
        display.textContent = num;
        waitingForSecondOperand = false;
    } else {

        if (display.textContent === '0') {  //if number is not 0 it will be replaced with new number
            display.textContent = num;// number other than 0 will be displayed
        } else {
            display.textContent += num;
        }
    }
}


function handleOperator(nextOperator) {
    const inputValue = parseFloat(display.textContent); // Convert display value to number to make calculationssss
    if (operator && waitingForSecondOperand) {
        operator = nextOperator; // when changing the operation before nkteb el 2nd numberr
        return;
    }
    if (firstOperand === '') {
        firstOperand = inputValue;
    } else if (operator) {
        const result = performCalculation(operator, firstOperand, inputValue); //handel multible operations  mn8ar equal 
        updateDisplay(String(result));
        firstOperand = result;
    }
    operator = nextOperator;
    waitingForSecondOperand = true;
}
// i didnt used eval to make calculation (built in function) instead i used switch to make  calculation based on operator and operands
function performCalculation(op, first, second) {
    switch (op) {
        case 'add': return first + second;
        case 'subtract': return first - second;
        case 'multiply': return first * second;
        case 'divide': return second !== 0 ? first / second : 'Error';
        default: return second;
    }
}

function handleEquals() {
    if (!operator) return;
    const secondOperand = parseFloat(display.textContent); // lw equal mn8ar operator before 
    const result = performCalculation(operator, firstOperand, secondOperand);
    updateDisplay(String(result));
    firstOperand = '';
    operator = '';
    waitingForSecondOperand = false;
}

function handleClear() {
    updateDisplay('0');
    firstOperand = '';
    operator = '';
    waitingForSecondOperand = false;
}

function handlePercent() {
    const value = parseFloat(display.textContent);
    updateDisplay(String(value / 100));
}

function handleDoubleZero() {
    if (display.textContent !== '0') {
        display.textContent += '00';
    }
}

document.querySelector('.calculator-buttons').addEventListener('click', function(e) {
    if (!e.target.classList.contains('btn')) return;
    if (e.target.classList.contains('number')) {
        const num = e.target.getAttribute('data-number');
        if (num !== '.') inputNumber(num);
        return;
    }
    if (e.target.classList.contains('operator')) {
        handleOperator(e.target.getAttribute('data-action'));
        return;
    }
    if (e.target.classList.contains('equals')) {
        handleEquals();
        return;
    }
    if (e.target.classList.contains('function')) {
        const action = e.target.getAttribute('data-action');
        if (action === 'clear') handleClear();
        else if (action === 'percent') handlePercent();
        else if (action === 'double-zero') handleDoubleZero();
        return;
    }
});

// Initialize display
updateDisplay('0');
