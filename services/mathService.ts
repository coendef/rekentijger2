import { MathProblem, ProblemType } from '../types';

export const generateProblem = (type: ProblemType): MathProblem => {
  const id = Math.random().toString(36).substr(2, 9);
  
  if (type === ProblemType.ADDITION) {
    // Generate a + b where a + b > 10 and a, b < 10
    // Start with a between 5 and 9
    const num1 = Math.floor(Math.random() * 5) + 5; // 5 to 9
    // Calculate space to 10
    const spaceToTen = 10 - num1;
    // num2 must be at least spaceToTen + 1, max 9
    const minNum2 = spaceToTen + 1;
    const maxNum2 = 9;
    const num2 = Math.floor(Math.random() * (maxNum2 - minNum2 + 1)) + minNum2;

    return {
      id,
      type,
      num1,
      num2,
      answer: num1 + num2,
      splitPart1: spaceToTen, // Needed to make 10
      splitPart2: num2 - spaceToTen, // The remainder
    };
  } else {
    // Subtraction: a - b where result < 10 and a > 10
    // a between 11 and 18
    const num1 = Math.floor(Math.random() * 8) + 11; // 11 to 18
    // distance to 10
    const distanceToTen = num1 - 10;
    // num2 must be larger than distanceToTen, max 9
    const minNum2 = distanceToTen + 1;
    const maxNum2 = 9;
    
    // Ensure we don't go negative or too complex, keep single digit subtraction
    const num2 = Math.floor(Math.random() * (maxNum2 - minNum2 + 1)) + minNum2;

    return {
      id,
      type,
      num1,
      num2,
      answer: num1 - num2,
      splitPart1: distanceToTen, // Remove this to get to 10
      splitPart2: num2 - distanceToTen, // Remove this from 10
    };
  }
};