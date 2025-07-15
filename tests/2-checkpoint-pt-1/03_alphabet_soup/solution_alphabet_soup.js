/* eslint-disable no-unused-vars, no-prototype-builtins */
function soup(phrase, characterBank) {
  const bankCount = {};

  for (let char of characterBank) {
    bankCount[char] = (bankCount[char] || 0) + 1;
  }
  for (let char of phrase) {
    if (!bankCount[char]) return false;
    bankCount[char]--; 
  }

  return true;
}