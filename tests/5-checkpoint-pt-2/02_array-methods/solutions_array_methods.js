/* eslint-disable no-unused-vars */
function useMapToUpperCase(string){
    let split=string.split(' ')
    return split.map((word)=>word.toUpperCase());
}

function useFilter(array){
    if (Array.isArray(array)) {
        return array.filter (word =>word.includes('@'))
    }
}
function sumWithReduce(arr,start=0){
return arr.reduce((sum,current)=>sum+current,start)
}

function filterEvensDoubleAndSum(array){
return array.filter (num=>num%2===0).map(sum=>sum*2).reduce((sum, current)=> sum+current,0)
}








