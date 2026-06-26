const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let currentValue = '0';
let previousValue = null;
let operator = null;
let waitingForSecondOperand = false;

function updateDisplay() {
  display.textContent = currentValue;
}

function clearCalculator() {
  currentValue = '0';
  previousValue = null;
  operator = null;
  waitingForSecondOperand = false;
  updateDisplay();
}

function deleteLastDigit() {
  if (waitingForSecondOperand) {
    return;
  }

  if (currentValue.length <= 1) {
    currentValue = '0';
  } else {
    currentValue = currentValue.slice(0, -1);
  }

  updateDisplay();
}

function inputDigit(digit) {
  if (waitingForSecondOperand) {
    currentValue = digit;
    waitingForSecondOperand = false;
  } else if (currentValue === '0' && digit !== '.') {
    currentValue = digit;
  } else {
    currentValue += digit;
  }

  updateDisplay();
}

function inputDecimal() {
  if (waitingForSecondOperand) {
    currentValue = '0.';
    waitingForSecondOperand = false;
  } else if (!currentValue.includes('.')) {
    currentValue += '.';
  }

  updateDisplay();
}

function performOperation(nextOperator) {
  const inputValue = parseFloat(currentValue);

  if (operator && waitingForSecondOperand) {
    operator = nextOperator;
    return;
  }

  if (previousValue === null) {
    previousValue = inputValue;
  } else if (operator) {
    const result = calculate(previousValue, inputValue, operator);
    currentValue = String(result);
    previousValue = result;
  }

  waitingForSecondOperand = true;
  operator = nextOperator;
  updateDisplay();
}

function calculate(first, second, operation) {
  switch (operation) {
    case '+':
      return first + second;
    case '-':
      return first - second;
    case '*':
      return first * second;
    case '/':
      if (second === 0) {
        return 'Error';
      }
      return first / second;
    case '%':
      return (first * second) / 100;
    default:
      return second;
  }
}

function equals() {
  if (!operator || previousValue === null) {
    return;
  }

  const inputValue = parseFloat(currentValue);
  const result = calculate(previousValue, inputValue, operator);

  currentValue = String(result);
  previousValue = null;
  operator = null;
  waitingForSecondOperand = false;
  updateDisplay();
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const { action, value } = button.dataset;

    if (action === 'clear') {
      clearCalculator();
    } else if (action === 'delete') {
      deleteLastDigit();
    } else if (action === 'percent') {
      performOperation('%');
    } else if (action === 'operator') {
      performOperation(value);
    } else if (action === 'equals') {
      equals();
    } else if (button.classList.contains('number')) {
      const digit = button.dataset.value;
      if (digit === '.') {
        inputDecimal();
      } else {
        inputDigit(digit);
      }
    }
  });
});

document.addEventListener('keydown', (event) => {
  const { key } = event;

  if (/^[0-9]$/.test(key)) {
    inputDigit(key);
  } else if (key === '.') {
    inputDecimal();
  } else if (['+', '-', '*', '/'].includes(key)) {
    performOperation(key);
  } else if (key === '%') {
    performOperation('%');
  } else if (key === 'Enter' || key === '=') {
    equals();
  } else if (key === 'Escape') {
    clearCalculator();
  } else if (key === 'Backspace') {
    deleteLastDigit();
  }
});

updateDisplay();
