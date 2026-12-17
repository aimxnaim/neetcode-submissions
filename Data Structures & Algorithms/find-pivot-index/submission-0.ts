class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    pivotIndex(nums: number[]): number {

        // 1. Form prefix sum of array
        let prefix = 0;
        let prefixArray = nums.map(item => prefix += item);

        // 2. iterate and form postfix sum of array
        const m = prefixArray.length;
        // let setNum = new Set(prefixArray);
        let lastElement = prefixArray[m-1] ;
        let postfix = lastElement;    

        for (let i = 0; i < m; i++) {
            // prefixArray[i]
            console.log('hello', postfix)
            if(postfix === prefixArray[i]) return i
            postfix = lastElement - prefixArray[i]
            // console.log(prefixArray[i], i)
            // console.log(setNum)
            // if(postfix === 0) return 0
            // if(setNum.has(postfix)) {
            //     console.log('heyoooo', postfix)
            //     return i % 2 
            // }
        }
        console.log(postfix)
        return -1
    }
}
