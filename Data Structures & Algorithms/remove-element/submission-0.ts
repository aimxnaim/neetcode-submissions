class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums: number[], val: number): number {
        let kept = nums.filter(item => item !== val)
        for(let i=0;i<kept.length; i++){
            nums[i]=kept[i]
        }
        // console.log(nums)
        return kept.length;
    }

}
