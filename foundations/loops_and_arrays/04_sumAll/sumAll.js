const sumAll = function(firstNumber, secondNumber) {
  const isPositiveInteger = (value) => Number.isInteger(value) && value >= 0;
  if (!isPositiveInteger(firstNumber) || !isPositiveInteger(secondNumber)) {
    return 'ERROR';
  }

  const smallest = Math.min(firstNumber, secondNumber);
  const largest = Math.max(firstNumber, secondNumber);

  let sum = 0;
  for (let i = smallest; i <= largest; i++) {
    sum += i;
  }
  return sum;
};

// Do not edit below this line
module.exports = sumAll;
