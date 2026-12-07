class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        let k = 0;
        let need = 0;

        let dupli = new Map<number, number>()
        while (k < nums.length) {
            need = target - nums[k];
            if (dupli.has(need)) {
                return [dupli.get(need), k]
            }
            dupli.set(nums[k], k)
            k++;
        }

        // return output
    }
}
