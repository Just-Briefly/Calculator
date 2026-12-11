function appendToDisplay(value) {
  const display = document.getElementById('display');

  if (display.value === 'Error' || display.value === 'Error: Nothing Entered' || display.value === 'Error: Invalid Input') {
    display.value = '';
  }

  display.value += value;
}


function calculateResult() {
  const display = document.getElementById('display');

  if (!display.value) {
    display.value = 'Error: Nothing Entered';
    return;
  }

  if (display.value.startsWith('Error')) return;

  // Checks if +, -, *, or / is missing
  if (!/[+\-*/]/.test(display.value)) {
    display.value = 'Error: Invalid Input';
    return;
  }

  try {
    display.value = eval(display.value);
  } catch {
    display.value = 'Error';
  }
}


function clearDisplay() {
  document.getElementById('display').value = '';
}


// Add event listener for keyboard input

document.addEventListener('keydown', function(event) {
  const key = event.key;

  if (
    key === '0' ||
    key === '1' ||
    key === '2' ||
    key === '3' ||
    key === '4' ||
    key === '5' ||
    key === '6' ||
    key === '7' ||
    key === '8' ||
    key === '9' ||
    key === '+' ||
    key === '-' ||
    key === '*' ||
    key === '/'
  ) {
    appendToDisplay(key);
  } else if (key === 'Enter' || key === '=') {
    event.preventDefault();
    calculateResult();
  } else if (key === 'Escape' || key === 'c' || key === 'C') {
    clearDisplay();
  } else if (key === 'Backspace') {
    const display = document.getElementById('display');
    
    if (display.value.startsWith('Error')) {
      clearDisplay();
    } else {
      display.value = display.value.slice(0, -1);
    }
  }
});
