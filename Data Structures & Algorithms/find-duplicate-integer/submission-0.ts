class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findDuplicate(nums: number[]): number {
        let n = new Set();
        for(let i=0; i< nums.length ; i++){
            if(n.has(nums[i])){
                return nums[i]
            }
            n.add(nums[i])
        }
    }
}
