class NumArray {
    /**
     * @param {number[]} nums
     */
    nums: number[];
    constructor(nums: number[]) {
        this.nums = nums
    }

    /**
     * @param {number} left
     * @param {number} right
     * @return {number}
     */
    sumRange(left: number, right: number): number {
        let totalSum = 0;
        for( let i = left;i<=right; i++){
            // console.log(`nums[${i}] `, this.nums[i])
            totalSum+=this.nums[i]
        }
        return totalSum
    }
}
