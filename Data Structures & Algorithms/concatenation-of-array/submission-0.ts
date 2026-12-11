class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums: number[]): number[] {
        const totaLength = nums.length;
        for(let i=0; i<totaLength; i++){
            nums[i+totaLength] = nums[i]
        }
        console.log(nums)
        return nums
    }
}
