// /* eslint-disable no-unused-vars */
// function repeat(str, num) {
//   let result = "";
//   for (let i = 0; i < num; i++) {
//     result += str;
//   }
//   return result;
// }
const sum = (arr) => {
  let total = 0;
  for (let value of arr) total += value;
  return total;
};

function join(arr, delimiter = "") {
  let elements = [...arr];
  if (elements.length === 0) return "";
  let result = elements[0];
  for (let i = 1; i < elements.length; i++) {
    result += delimiter + elements[i];
  }
  return result;
}

// const gridGenerator = (num) => {
//   if (num == 0) return '';
//   let result = '';
//   for (let i = 0; i < num; i++) {
//     for (let j = 0; i < num; j++){
//       if ((i + j) % 2) {
//         result+= "#";
//       } else {
//         result +=' ';
//       }
//     }
//     result += "\n";
//   }
//   return result;
// };

const paramify=(object)=>{
    let result='';
    let objsKeys=Object.keys(object);
    for (let i=0; i<keys.length;i++){
        let key =objsKeys[i];
  result= `${key}=${object[key]}`;
    if (i < objsKeys.length - 1) result += '&'; 
  }
  return result;
}

function paramifyObjectKeys(obj) {
  let keys = Object.keys(obj).sort();
  let pairs = keys.map(key => `${key}=${obj[key]}`);
  return pairs.join('&');
}

function sort(array) {
  let result = [...array]; 
debugger;
  for (let i = 0; i < result.length; i++) {
    for (let j = 0; j < result.length - 1; j++) {
      if (result[j] > result[j + 1]) {
        let temp = result[j];
        result[j] = result[j + 1];
        result[j + 1] = temp;
      }
    }
  }

  return result;
}
sort([1,2,9,7,4,7]);




