import runGame from '../index.js';

const DESCRIPTION = '¿Qué número falta en la progresión?';
const PROGRESSION_LENGTH = 10;

const getRandomNumber = (min = 1, max = 50) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const buildProgression = (start, step, length) => {
  const progression = [];
  for (let i = 0; i < length; i += 1) {
    progression.push(start + i * step);
  }
  return progression;
};

const generateRound = () => {
  const start = getRandomNumber(1, 30);
  const step = getRandomNumber(2, 10);
  const progression = buildProgression(start, step, PROGRESSION_LENGTH);
  const hiddenIndex = getRandomNumber(0, PROGRESSION_LENGTH - 1);
  const correctAnswer = String(progression[hiddenIndex]);

  progression[hiddenIndex] = '..';
  const question = progression.join(' ');

  return [question, correctAnswer];
};

export default () => runGame(DESCRIPTION, generateRound);
