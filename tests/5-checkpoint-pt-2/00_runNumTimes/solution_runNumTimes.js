/* eslint-disable no-unused-vars */
function runNumTimes(func,num){
let count=1;
let myArray=[];
let myString='';
for (let i=1;i<=num;i++){
    myString += func();
    myArray.push(i);
    count++
}
}
function func(){
    return 'Hello'
}