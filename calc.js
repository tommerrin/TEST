let currentValue = '0';
let previousValue = '';
let operator = null;
let shouldResetDisplay = false;
let expressionStr = '';

const resultEl = document.getElementById('result');
const expressionEl = document.getElementById('expression');

function updateDisplay() {
  resultEl.textContent = currentValue;
  expressionEl.textContent = expressionStr;
}

function inputDigit(digit) {
  if (shouldResetDisplay) {
    currentValue = digit;
    shouldResetDisplay = false;
  } else {
    currentValue = currentValue === '0' ? digit : currentValue + digit;
  }
  updateDisplay();
}

function inputDot() {
  if (shouldResetDisplay) {
    currentValue = '0.';
    shouldResetDisplay = false;
    updateDisplay();
    return;
  }
  if (!currentValue.includes('.')) {
    currentValue += '.';
  }
  updateDisplay();
}

function inputOperator(op) {
  if (operator && !shouldResetDisplay) {
    calculate(true);
  }
  previousValue = currentValue;
  operator = op;
  shouldResetDisplay = true;

  const symbols = { '+': '+', '-': '−', '*': '×', '/': '÷' };
  expressionStr = previousValue + ' ' + symbols[op];
  updateDisplay();
}

function calculate(chained = false) {
  if (!operator || !previousValue) return;

  const a = parseFloat(previousValue);
  const b = parseFloat(currentValue);
  let result;

  switch (operator) {
    case '+': result = a + b; break;
    case '-': result = a - b; break;
    case '*': result = a * b; break;
    case '/':
      if (b === 0) {
        currentValue = 'שגיאה';
        expressionStr = '';
        operator = null;
        previousValue = '';
        updateDisplay();
        return;
      }
      result = a / b;
      break;
  }

  const symbols = { '+': '+', '-': '−', '*': '×', '/': '÷' };

  if (!chained) {
    expressionStr = previousValue + ' ' + symbols[operator] + ' ' + currentValue + ' =';
  }

  currentValue = parseFloat(result.toFixed(10)).toString();
  operator = null;
  previousValue = '';
  shouldResetDisplay = !chained;
  updateDisplay();
}

function clearAll() {
  currentValue = '0';
  previousValue = '';
  operator = null;
  shouldResetDisplay = false;
  expressionStr = '';
  updateDisplay();
}

function toggleSign() {
  if (currentValue !== '0' && currentValue !== 'שגיאה') {
    currentValue = currentValue.startsWith('-')
      ? currentValue.slice(1)
      : '-' + currentValue;
    updateDisplay();
  }
}

function inputPercent() {
  const val = parseFloat(currentValue);
  if (!isNaN(val)) {
    currentValue = (val / 100).toString();
    updateDisplay();
  }
}

// Keyboard support
document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') inputDigit(e.key);
  else if (e.key === '.') inputDot();
  else if (e.key === '+') inputOperator('+');
  else if (e.key === '-') inputOperator('-');
  else if (e.key === '*') inputOperator('*');
  else if (e.key === '/') { e.preventDefault(); inputOperator('/'); }
  else if (e.key === 'Enter' || e.key === '=') calculate();
  else if (e.key === 'Escape') clearAll();
  else if (e.key === 'Backspace') {
    if (currentValue.length > 1) {
      currentValue = currentValue.slice(0, -1);
    } else {
      currentValue = '0';
    }
    updateDisplay();
  }
});
