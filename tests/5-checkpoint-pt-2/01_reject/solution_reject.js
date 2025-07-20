/* eslint-disable no-unused-vars */
function reject(arr, func) {
    let result = [];
    if (Array.isArray(arr)) {
        for (let i = 0; i < arr.length; i++) {
            if (!func(arr[i])) {
                result.push(arr[i]);
            }
        }
    }
    return result;
}

function testWord(word) {
    return word.length >= 3;
}

function isNegNum(num) {
    return num < 0;
}
