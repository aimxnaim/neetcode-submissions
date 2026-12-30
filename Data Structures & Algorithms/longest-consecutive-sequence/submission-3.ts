class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {

        // 1. Brute force
        let numsSorted = new Set(nums.sort((a, b) => a - b)) // need to change cause violating O(n) requirement
        // console.log(numsSorted)
        let highestCount = 0; let currCount = 1;
        let i = 0;
        for (const item of numsSorted) {
            if (numsSorted.has(item + 1)) currCount++;
            else currCount = 1 ;
            console.log(item)
            highestCount = Math.max(highestCount, currCount)
            i++
        }
        return highestCount
    }
}
