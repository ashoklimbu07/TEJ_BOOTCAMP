/* eslint-disable no-unused-vars */
function forEach(array, callback) {
  for (let i = 0; i < array.length; i++) {
    callback(array[i]);
  }
}
function doubler(num) {
  return num * 2;
}
function map(array, callback) {
  const result = [];
  for (let i = 0; i < array.length; i++) {
    result.push(callback(array[i]));
  }
  return result;
}
function filter(array, callback) {
  let result = [];
  for (let i = 0; i < array.length; i++) {
    let current = array[i];
    if (callback(current)) {
      result.push(current);
    }
  }
  return result;
}
function evenFilter(num) {
  return num % 2 === 0;
}
function oddFilter(num) {
  return num % 2 !== 0;
}

function includes(source, target) {
  if (Array.isArray(source)) {
    for (let value of source) {
      if (value == target) return true;
    }
  } else if (typeof source === "object" && source !== null) {
    for (let key in source) {
      if (source[key] === target) return true;
    }
  }
  return false;
}

function countWords(start, sentence) {
  const lenthCOunter = sentence.split(" ").length;
  return start + lenthCOunter;
}

function reduce(source, startingValue, func) {
  let result = startingValue;

  for (let i = 0; i < source.length; i++) {
    result = func(result, source[i]);
  }

  return result;
}
function sum(array) {
  return reduce(array, 0, (a, b) => a + b);
}
function every(array, testFn) {
  return reduce(array, true, (acc, current) => acc && testFn(current));
}
function some(array, testFn) {
  return reduce(array, false, (acc, current) => acc || testFn(current));
}
