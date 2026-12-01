class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        let k = 0
        // for (let k=0; k < nums.length; k++) {
        while(k<nums.length){
            // if(nums[k] === )
            for (let i = k+1; i < nums.length; i++) {
                if (nums[k] === nums[i]) {
                console.log(`nums[${k}]=${nums[k]} nums[${i}]=${nums[i]}`)
                    return true
                }
            }
            k++
        }
        return false
    }
}
