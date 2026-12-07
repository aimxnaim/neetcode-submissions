class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        let k = 0;
        let need = 0;

        let indexOf = new Map<number, number>()
        while (k < nums.length) {
            need = target - nums[k];
            if (indexOf.has(need)) {
                return [indexOf.get(need), k]
            }
            indexOf.set(nums[k], k)
            k++;
        }

        return []
    }
}
