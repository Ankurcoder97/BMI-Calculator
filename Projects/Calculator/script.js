const add = document.getElementById('plus');
const minus = document.getElementById('minus');
const multiply = document.getElementById('multiply');
const division = document.getElementById('divide');

const buttons = [add, minus, multiply, division];

buttons.forEach(button => {
  button.addEventListener('click', (event) => {
    const number1 = Number(document.getElementById('first').value);
    const number2 = Number(document.getElementById('second').value);
    
    let result = 0;
    if (event.target.id === 'plus') result = number1 + number2;
    if (event.target.id === 'minus') result = number1 - number2;
    if (event.target.id === 'multiply') result = number1 * number2;
    if (event.target.id === 'divide') result = number1 / number2;

    document.getElementById('result').innerHTML = "Result: " + result;
  });
});
