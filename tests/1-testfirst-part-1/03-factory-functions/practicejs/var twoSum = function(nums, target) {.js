var twoSum = function(nums, target) {
    let result ={};
    for (let i in nums){
        let num=nums[i];
        let complement=target-num;
        if((complement) in result){
            return [ result[complement], i] 
        }
    result[num]=i;
    }
    return false;
};
console.log(twoSum([2,7,8,11],9))