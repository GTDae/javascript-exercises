const pascal = function (n) {
  // Base case: the first row.
  if (n === 1) return [1];

  // Recursive case: build this row from the one above it.
  const above = pascal(n - 1);
  const row = [1];
  for (let i = 1; i < above.length; i += 1) {
    row.push(above[i - 1] + above[i]); // each inner number is the sum of the two above it
  }
  row.push(1);
  return row;
};

// Do not edit below this line
module.exports = pascal;
