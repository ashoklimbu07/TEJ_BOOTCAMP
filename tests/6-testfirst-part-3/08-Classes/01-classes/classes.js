/* eslint-disable no-unused-vars */
class Mammal{
constructor(name){
this.name=name;
this.offspring=[];
}
sayHello(){
    return `My name is ${this.name}, I'm a ${this.constructor.name}`;
}
haveBaby(){
const child= new this.constructor(`Baby ${this.name}`)
this.offspring.push(child);
return child;
}
}

class Cat extends Mammal {
  constructor(name, color) {
    super(name);         
    this.color = color; 
  }

  meow() {
    return 'meow';
  }

haveBaby(color) {
    const greenCat = new this.constructor(`Baby ${this.name}`,color);
    this.offspring.push(greenCat);
    return greenCat;
  }
}
class Dog extends Mammal {
  constructor(name, breed) {
    super(name);         
    this.breed= breed; 
  }

  bark() {
    return 'RUFF RUFF';
  }

haveBaby(breed) {
    const beagle = new this.constructor(`Baby ${this.name}`,breed);
    this.offspring.push(beagle);
    return beagle;
  }
}
let myMammal = new Mammal();