import runGame from '../index.js';

const DESCRIPTION = '¿Cuál es el resultado de la expresión?';
const OPERATORS = ['+', '-', '*'];

const getRandomNumber = (min = 1, max = 25) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const calculate = (num1, num2, operator) => {
  switch (operator) {
    case '+':
      return num1 + num2;
    case '-':
      return num1 - num2;
    case '*':
      return num1 * num2;
    default:
      throw new Error(`Operador desconocido: '${operator}'`);
  }
};

const generateRound = () => {
  const num1 = getRandomNumber();
  const num2 = getRandomNumber();
  const operator = OPERATORS[getRandomNumber(0, OPERATORS.length - 1)];
  const question = `${num1} ${operator} ${num2}`;
  const correctAnswer = String(calculate(num1, num2, operator));
  return [question, correctAnswer];
};

export default () => runGame(DESCRIPTION, generateRound);
