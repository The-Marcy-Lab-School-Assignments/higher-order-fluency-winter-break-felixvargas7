// Test data
const animals = ['cheetah', 'dog', 'cat', 'dodobird', 'bear', 'dolphin'];
const numbers = [22, 15, 1114, 416, 37, 4];
const alumni = [
  { name: 'Ana', job: 'UBS', language: 'JavaScript', age: 24 },
  { name: 'Stephanie', job: 'JPMorgan', language: 'JavaScript', age: 25 },
  { name: 'Devonte', job: 'SqaureSpace', language: 'JavaScript', age: 27 },
  { name: 'Cielo', job: 'NYT', language: 'JavaScript', age: 25 },
  { name: 'Randy', job: 'Palo Alto', language: 'JavaScript', age: 23 },
  { name: 'Azim', job: ' UBS', language: 'JavaScript', age: 25 },
  { name: 'Melissa', job: 'NYT', language: 'JavaScript', age: 27 },
];

// Questions 1-7 (using animals array)

// Question 1
const pluralize = () => {
  const animalPlurals = animals.map((animal) => animal + "s");
  return animalPlurals;
}

// Question 2 
/*
This question wants me to take each string in an array, 
take the first character, (slice)
uppercase it, (toUpperCase)
then return it to the string and display the new string ()
*/
const uppercase = (animals) => {
  const animalUpperCase = animals.map((animal) => animal[0].toUpperCase() + animal.slice(1));
  return animalUpperCase;
}

// Question 3
const longWords = (animals) => {
  const animalLongWord = animals.filter((animal) => animal.length > 3);
  return animalLongWord;
}

// Question 4
const oddLength = (animals) => {
  const animalOddLength = animals.filter((animal) => animal.length % 2 !== 0);
  return animalOddLength
}

// Question 5
const longToShort = (animals) => {
  const animalLongToShort = [...animals].sort((a, b) => b.length - a.length);
  return animalLongToShort;
}

// Question 6
const noVowel = (animals) => {
  const animalNoVowels = animals.map((animal) => animal.replace(/[aeiou]/gi, 'x'));
  return animalNoVowels;
}

// Question 7
const allFour = (animals) => {
  const animalAllFours = animals.every((animal) => animal.length === 4);
  return animalAllFours;
}

// Questions 8-9 (using numbers array)

// Question 8
const sum = (numbers) => {
  const numSum = numbers.reduce((acc, curr) => acc + curr, 0);
  return numSum;
}

// Question 9 
const evenNumbers = (numbers) => {
  const numsEven = numbers.filter((number) => number % 2 === 0);
  return numsEven;
}

// Questions 10-15 (using alumni array)

// Question 10
const oddJob = (alumni) => {
  const alumniOddJobs = alumni.filter((alums) => alums.job.length % 2 !== 0);
  return alumniOddJobs;
}

// Question 11
const updateLanguage = (alumni) => {
  const alumniUpdateLanguage = alumni.filter((alums) => alums.language === 'JavaScript').map((alums) => alums.language = 'ES6');
  return alumni;
}

// Question 12
const orderedAlumni = (alumni) => {
  const alumniOrderedAlum = [...alumni].sort((a, b) => b.age - a.age);
  return alumniOrderedAlum;
}

// Question 13
const averageAge = (alumni) => {
  const alumniAverageAge = alumni.reduce((acc, person) => acc + person.age, 0);
  return Math.round(alumniAverageAge / alumni.length);
}

// Question 14
const ninetiesBabies = (alumni) => {
  const alumniNinetiesBabies = alumni.filter((alums) => alums.age > 25);
  return alumniNinetiesBabies;
}

// Question 15
const allUseJavaScript = (alumni) => {
  const alumniAllUseJavaScript = alumni.every((alums) => alums.language !== 'JavaScript');
  return alumniAllUseJavaScript;
};

// Test the functions
console.log('=== Testing with animals array (Questions 1-7) ===');
console.log('1. pluralize:', pluralize(animals));
console.log('2. uppercase:', uppercase(animals));
console.log('3. longWords:', longWords(animals));
console.log('4. oddLength:', oddLength(animals));
console.log('5. longToShort:', longToShort(animals));
console.log('6. noVowel:', noVowel(animals));
console.log('7. allFour:', allFour(animals));

console.log('\n=== Testing with numbers array (Questions 8-9) ===');
console.log('8. sum:', sum(numbers));
console.log('9. evenNumbers:', evenNumbers(numbers));

console.log('\n=== Testing with alumni array (Questions 10-15) ===');
console.log('10. oddJob:', oddJob(alumni));
console.log('11. updateLanguage:', updateLanguage(alumni));
console.log('12. orderedAlumni:', orderedAlumni(alumni));
console.log('13. averageAge:', averageAge(alumni));
console.log('14. ninetiesBabies:', ninetiesBabies(alumni));
console.log('15. allUseJavaScript:', allUseJavaScript(alumni));

// Export functions for testing
module.exports = {
  pluralize,
  uppercase,
  longWords,
  oddLength,
  longToShort,
  noVowel,
  allFour,
  sum,
  evenNumbers,
  oddJob,
  updateLanguage,
  orderedAlumni,
  averageAge,
  ninetiesBabies,
  allUseJavaScript,
};
