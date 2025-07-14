/* eslint-disable no-unused-vars */
function createCalculator() {
  let total = 0;
  return {
    add: num => total += num,
    subtract: num => total -= num,
    clear: () => total = 0,
    value: () => total
  };
  
}
const addSquareMethod = arr => {
  for (let calc of arr) calc.square = () => calc.value() ** 2;
  return arr;
};


function createHumanCalculator() {
  const calculatorProto = {
    add(num) {
      this.total += num;
    },
    subtract(num) {
      this.total -= num;
    },
    value() {
      return this.total;
    },
    clear() {
      this.total = -10;
    }
  };

  const instance = Object.create(calculatorProto);
  instance.total = -10;

  return instance;
}
