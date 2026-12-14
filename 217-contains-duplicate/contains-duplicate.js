/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function(arr) {
    

        const seen = new Set();
    for (let i = 0; i < arr.length; i++) {

        if (seen.has(arr[i])) {
            return true
        }

        seen.add(arr[i])



    }

    return false
};