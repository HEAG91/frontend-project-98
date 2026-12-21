import runGame from '../index.js';

const DESCRIPTION = 'Responde "yes" si el número es par, de lo contrario responde "no".';

const isEven = (number) => number % 2 === 0;

const getRandomNumber = (min = 1, max = 100) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const generateRound = () => {
  const questionNumber = getRandomNumber();
  const correctAnswer = isEven(questionNumber) ? 'yes' : 'no';
  return [String(questionNumber), correctAnswer];
};

export default () => runGame(DESCRIPTION, generateRound);
