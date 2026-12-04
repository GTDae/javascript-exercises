const factorial = function (n) {
  // Only whole numbers from 0 up. Strings, floats, negatives and arrays get undefined.
  if (!Number.isInteger(n) || n < 0) return undefined;

  // Base case: the answer is known without asking again. Stops the recursion.
  if (n === 0) return 1;

  // Recursive case: 5! is 5 times 4!, and 4! is somebody else's problem.
  return n * factorial(n - 1);
};

// Do not edit below this line
module.exports = factorial;
