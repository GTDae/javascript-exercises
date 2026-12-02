const fibonacci = function(position) {
  const isPositiveNumber =
    typeof position === 'number' && !Number.isNaN(position) && position > 0;
  if (!isPositiveNumber) return 'OOPS';

  let previous = 0;
  let current = 1;
  for (let i = 1; i < position; i++) {
    const next = previous + current;
    previous = current;
    current = next;
  }
  return current;
};

// Do not edit below this line
module.exports = fibonacci;
