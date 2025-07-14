/* eslint-disable no-unused-vars, no-prototype-builtins */
function findObjPropsHasOwn(obj) {
  let keys = Object.keys(obj);
  let result = [];
  for (let i = 0; i < keys.length; i++) {
    if (obj.hasOwnProperty(keys[i])) {
      result.push(keys[i]);
    }
  }

  return result.join(', ');
}
function findObjKeys(obj) {
  return Object.keys(obj).join(', ');
}
