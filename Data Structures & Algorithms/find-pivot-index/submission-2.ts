class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    pivotIndex(nums: number[]): number {

        // 1. Form prefix sum of array
        let running = 0;
        let prefixArray = nums.map(item => running += item);

        // 2. iterate and form leftSum and rightSum
        const m = prefixArray.length;
        let total = prefixArray[m - 1];

        for (let i = 0; i < m; i++) {
            let leftSum = i === 0 ? 0 : prefixArray[i - 1];
            let rightSum = total - prefixArray[i]
            if (leftSum === rightSum) return i
        }
        return -1
    }
}
