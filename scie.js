let display = document.getElementById('display');

function appendNumber(num) {
  display.value += num;
}

function appendOperator(op) {
  display.value += op;
}

function clearDisplay() {
  display.value = '';
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = 'Error';
  }
}

function scientific(func) {
  let value = parseFloat(display.value);
  if (isNaN(value)) return;

  switch(func) {
    case 'sqrt':
      display.value = Math.sqrt(value);
      break;
    case 'sin':
      display.value = Math.sin(value);
      break;
    case 'cos':
      display.value = Math.cos(value);
      break;
    case 'tan':
      display.value = Math.tan(value);
      break;
  }
}
