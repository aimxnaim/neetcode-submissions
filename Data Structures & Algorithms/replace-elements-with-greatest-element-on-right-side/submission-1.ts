class Solution {
    /**
     * @param {number[]} arr
     * @return {number[]}
     */
    replaceElements(arr: number[]): number[] {

        // 1. Brute force
        // let k = 0;
        // while (k < arr.length) {
        //     if ((arr.slice(k + 1)).length === 0) {
        //         arr[k] = -1
        //     } else {
        //         arr[k] = Math.max(...arr.slice(k + 1))
        //     }

        //     k++;
        // }
        // return arr

        // Method 2 
        // Time complexity : O(n)
        // Space complexity : O(n)
        let k = -1;
        let n = arr.length;
        let currNo = 0;
        while (n > 0) {
            currNo = arr[--n]
            arr[n] = k;
            k = Math.max(currNo, k)
        }

        return arr
    }
}
