/**
 Do not return anything, modify nums in-place instead.
 */
function moveZeroes(nums: number[]): void {
    let i =0 ;
    let j= 0;
    while(j<nums.length){
        if(nums[j] !== 0){
            let temp = nums[i];
            nums[i] = nums[j];
            nums[j]= temp;
            i++
        }
        j++
    }
};