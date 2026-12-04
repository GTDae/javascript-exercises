const contains = function (object, searchValue) {
  for (const value of Object.values(object)) {
    // Object.is is like === except that NaN equals NaN.
    // Objects and arrays match only when they are the very same one.
    if (Object.is(value, searchValue)) return true;

    // A nested object is a smaller version of the same problem.
    // typeof null is "object", so null has to be ruled out by hand.
    if (typeof value === "object" && value !== null && contains(value, searchValue)) {
      return true;
    }
  }

  // Base case: every value was looked at (or there were none) and nothing matched.
  return false;
};

// Do not edit below this line
module.exports = contains;
