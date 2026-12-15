function removeDuplicates(nums: number[]): number {

    let i = 0;
    let j = 1

    while (j < nums.length) {
        if (nums[i] === nums[j]) {
            j++
        }
        else {
            i++
            nums[i] = nums[j]
        }
    }
    return i + 1
}
console.log(removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]))