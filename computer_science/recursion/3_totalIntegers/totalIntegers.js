const totalIntegers = function (collection) {
  // Only arrays and objects can be searched.
  if (typeof collection !== "object" || collection === null) return undefined;

  let count = 0;
  for (const value of Object.values(collection)) {
    if (Number.isInteger(value)) {
      count += 1; // base case: a plain integer counts as one
    } else if (typeof value === "object" && value !== null) {
      count += totalIntegers(value); // recursive case: count whatever is inside
    }
    // Everything else (strings, NaN, floats, functions) counts as nothing.
  }
  return count;
};

// Do not edit below this line
module.exports = totalIntegers;
