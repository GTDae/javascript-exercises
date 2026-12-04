const permutations = function (numbers) {
  // Base case: an empty list can be arranged exactly one way, as nothing.
  if (numbers.length === 0) return [[]];

  const result = [];
  numbers.forEach((first, index) => {
    // Take one number out to go first...
    const rest = [...numbers.slice(0, index), ...numbers.slice(index + 1)];
    // ...then every arrangement of the others can follow it.
    for (const arrangement of permutations(rest)) {
      result.push([first, ...arrangement]);
    }
  });
  return result;
};

// Do not edit below this line
module.exports = permutations;
