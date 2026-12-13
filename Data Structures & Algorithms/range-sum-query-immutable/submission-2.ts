class NumArray {
    /**
     * @param {number[]} nums
     */

    /* 
    Method 1 :
    Time complexity: O(n)
    Space Complexity: O(n) - keeping an array as reference 
     */

    // nums: number[];
    // constructor(nums: number[]) {
    //     this.nums = nums
    // }

    // /**
    //  * @param {number} left
    //  * @param {number} right
    //  * @return {number}
    //  */
    // sumRange(left: number, right: number): number {
    //     let totalSum = 0;
    //     for (let i = left; i <= right; i++) {
    //         totalSum += this.nums[i]
    //     }
    //     return totalSum
    // }

    nums: number[];
    constructor(nums: number[]) {
        let k = 0;
        let totalSum = 0;
        while (k < nums.length) {
            totalSum += nums[k]
            nums[k] = totalSum
            k++
        }

        this.nums = nums
    }

    /**
     * @param {number} left
     * @param {number} right
     * @return {number}
     */
    sumRange(left: number, right: number): number {
        console.log(this.nums)
        console.log(`${this.nums[right]} - ${this.nums[left]}`, this.nums[right]- this.nums[left])
        if(left === 0) {
            return this.nums[right]
        }
        return this.nums[right] - this.nums[left-1]
    }
}
