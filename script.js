const display = document.getElementById('display');
const handleButtonClick = (e) => {
  const value = e.target.dataset.value;
  if (value === '=') {
    try {
      display.value = eval(display.value);
    } catch {
      display.value = 'Error';
    }
  } else if (value === 'C') {
    display.value = '';
  } else {
    display.value += value;
  }
};
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
  button.addEventListener('click', handleButtonClick);
});
