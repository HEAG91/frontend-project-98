import runGame from '../index.js';

const DESCRIPTION = 'Responde "yes" si el número dado es primo. De lo contrario, responde "no".';

const isPrime = (number) => {
  if (number < 2) {
    return false;
  }

  for (let i = 2; i <= Math.sqrt(number); i += 1) {
    if (number % i === 0) {
      return false;
    }
  }

  return true;
};

const getRandomNumber = (min = 1, max = 100) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const generateRound = () => {
  const questionNumber = getRandomNumber();
  const correctAnswer = isPrime(questionNumber) ? 'yes' : 'no';
  return [String(questionNumber), correctAnswer];
};

export default () => runGame(DESCRIPTION, generateRound);
