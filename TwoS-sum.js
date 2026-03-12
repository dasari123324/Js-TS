/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(num, target) {

    let result = [];

    for (let i = 0; i< num.length; i++)
    {
        for (let j = i+1; j< num.length; j++)
        {
            if (num[i] + num[j] == target)
            {
                result.push(i,j)
            }
        }
    }

    return result;
    
};

console.log(twoSum([2,7,11,15],17))