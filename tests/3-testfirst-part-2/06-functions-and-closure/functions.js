/* eslint-disable no-unused-vars */
function concatString() {
  const argsArray = Array.from(arguments);
  return argsArray.join("");
}

function yourFunctionRunner() {
  return Array.from(arguments)
    .map((fn) => fn())
    .join("");
}

function makeAdder(x) {
  return function (y) {
    return x + y;
  };
}
function once(fn) {
  let called = false;
  return function () {
    if (called) {
      return "the function has already been called...";
    } else {
      called = true;
      return fn();
    }
  };
}

function createObjectWithClosures() {
  let value = 0;

  return {
    oneIncrementer: function () {
      value += 1;
    },
    tensIncrementer: function () {
      value += 10;
    },
    getValue: function () {
      return value;
    },
    setValue: function (newValue) {
      value = newValue;
    },
  };
}

function dontSpillTheBeans(initialSecret) {
  let secret = initialSecret;
  return {
    getSecret: function () {
      return secret;
    },
    setSecret: function (newSecret) {
      secret = newSecret;
    },
  };
}
