const getAge = function(person) {
  // A person with no yearOfDeath is still alive, so their age runs up to this year.
  const lastYear = person.yearOfDeath ?? new Date().getFullYear();
  return lastYear - person.yearOfBirth;
};

const findTheOldest = function(people) {
  return people.reduce((oldest, person) => {
    return getAge(person) > getAge(oldest) ? person : oldest;
  });
};

// Do not edit below this line
module.exports = findTheOldest;
