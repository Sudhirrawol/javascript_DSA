function majorityElement(nums: number[]): number {
  let result: Record<string, number> = {};
  let max = 0;
  let maxNum = 0;

  for (let s of nums) {
    if (s in result) {
      result[s] += 1;
    } else {
      result[s] = 1;
    }
  }
  for (let [key, count] of Object.entries(result)) {
    if (count > max) {
      max = count;
      maxNum = Number(key);
    }
  }
  return maxNum;
};