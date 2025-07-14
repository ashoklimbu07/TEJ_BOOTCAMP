/* eslint-disable no-unused-vars */
const setPropsOnObj = obj => {
  obj.x = 7;
  obj.y = 8;
  obj.onePlus = num => num + 1;
};
const setPropsOnArr = arrayObj => {
  arrayObj.hello=()=> 'Hello!';
  arrayObj.full = 'stack';
  arrayObj[0] = 5;
  arrayObj.twoTimes = num => num * 2;
};
const setPropsOnFunc=funcObject=>{
    funcObject.year='20??';
    funcObject.divideByTwo= num=> num=num/2;
};
const shallowCopy = (a, b) =>
  Array.isArray(a) && Array.isArray(b) ? [...a, ...b] : { ...a, ...b };