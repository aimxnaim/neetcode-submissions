class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums: number[], val: number): number {

        // 1. Brute force
        // let kept = nums.filter(item => item !== val)
        // for(let i=0;i<kept.length; i++){
        //     nums[i]=kept[i]
        // }
        // return kept.length;

        // 2. Iterate - 1
        let k = 0;
        for(let i=0;i<nums.length; i++){
            if(nums[i] !== val){
                nums[k] = nums[i]
                k++
            }
        }

        return k
    }

}
