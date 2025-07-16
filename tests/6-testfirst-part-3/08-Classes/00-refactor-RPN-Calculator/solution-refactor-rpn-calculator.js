/* eslint-disable no-unused-vars, no-throw-literal*/

/*
  Refactor the constructor function below and use ES2015 Class Syntax
*/
class RPNCalculator{
  constructor (){
    this.total=0;
    this.stack=[];
  }
push(number){
  this.stack.push(number);
}
check(){
  if(this.stack.length<2){
    throw `rpnCalculatorInstance is empty`;
  }
}
plus(){
  this.check();
  this.total=this.stack.reduce(function(acc, currentVal){
    return acc+currentVal;
  })
  this.stack=[this.total];
}
minus(){
  this.check();
  this.total=this.stack.reduce(function(acc, currentVal){
    return acc-currentVal;
  })
  this.stack=[this.total];
}

times(){
  this.check();
  this.total=this.stack.reduce(function(acc, currentVal){
    return acc*currentVal;
  })
  this.stack=[this.total];
}
divide(){
  this.check();
  this.total=this.stack.reduce(function(acc, currentVal){
    return acc/currentVal;
  })
  this.stack=[this.total];
}

value(){
  return this.stack[this.stack.length - 1] || 0;
}
}
let rpnCalculatorInstance = new RPNCalculator();