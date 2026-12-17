class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {

        // 1. form predix of product array 
        let running = 1
        let prefix = nums.map(item => running *= item)
        // console.log('prefix', prefix)

        const totalLength = nums.length;
        let k = totalLength - 1;
        let suffix = []
        let suffixValue = 1;

        while (k >= 0) {
            suffixValue *= nums[k]
            suffix[k] = suffixValue
            k--
        }

        for (let i = 0; i < totalLength; i++) {
            let leftProduct = i === 0 ? 1 : prefix[i - 1];
            let rightProduct = i === totalLength - 1 ? 1 : suffix[i + 1]
            // console.log(leftProduct, rightProduct)
            nums[i] = leftProduct * rightProduct
        }

        // console.log('suffix', suffix)
        return nums
    }
}
