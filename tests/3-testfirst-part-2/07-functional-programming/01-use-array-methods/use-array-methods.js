/* eslint-disable no-unused-vars */
// function indexAndValue(array) {
//   return array.map((val, idx) => {
//     return { index: idx, value: val };
//   });
// }
// function capitalize(str) {
//   return str.toUpperCase();
// }

// function swapCase(str) {
// const words = str.split(" ");
// const swappedWords = words.map(function(word, index){
//     if (index % 2 === 0) {
//       return capitalize(word);
//     } else {
//       return word;
//   }})

//   return swappedWords.join(" ");
// }
// function extensionSearch(ext, files) {
//   return files.filter(function(file) {
//     return file.endsWith(`.${ext}`);
//   });
// }
// function getPopulation(countries, selectedNames) {
//   return countries.reduce(function (total, country) {
//     if (selectedNames.length === 0) {
//       return total + country.population;
//     }
//     if (selectedNames.includes(country.name)) {
//       return total + country.population;
//     }
//     return total;
//   }, 0); 
// }
// function keyifyArrayOfObjects(key, array) {
//   return array.reduce((acc, obj) => {
//     acc[obj[key]] = obj;
//     return acc;
//   }, {});
// }
// function powerLevelAverage(superheroes) {
//   const totalPower = superheroes.reduce((accumulator, hero) => {
//     return accumulator + hero.powerLevel;
//   }, 0);
//   const average = totalPower / superheroes.length;
//   return Math.round(average);
// }
// function mapReduce(array, callback) {
//   return array.reduce((accumulator, currentValue, index) => {
//     const newValue = callback(currentValue, index, array);
//     accumulator.push(newValue); 
//     return accumulator;
//   }, []);
// }
// function filterReduce(array, callback) {
//   return array.reduce(function(accumulator, currentValue) {
//     if (callback(currentValue)) {
//       accumulator.push(currentValue);
//     }
//     return accumulator;
//   }, []);
// }

// function inYourBudget(maxPrice,array){
// return array.filter(function(array){
// return array.price<=maxPrice;
// })
// .map (function(array){
// return array.item;
// })
// }

// function separateAndReturnNames(array, keyname, maxLength) {
//   return array
//     .filter(function(item) {
//       return item[keyname].length <= maxLength;
//     })
//     .map(function(item) {
//       return item[keyname];
//     });
// }
function priorityTodoDuration(array){
  return array
  .filter(function(item){
return item.priority==='high';
  })
  .reduce((function(acc, currentValue){
return acc+currentValue['duration']
  }),0)
}





