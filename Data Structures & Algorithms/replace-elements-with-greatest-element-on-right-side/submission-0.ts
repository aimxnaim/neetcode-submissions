class Solution {
    /**
     * @param {number[]} arr
     * @return {number[]}
     */
    replaceElements(arr: number[]): number[] {
        let k = 0;
        while (k < arr.length) {
            if ((arr.slice(k + 1)).length === 0) {
                arr[k] = -1
            } else {
                arr[k] = Math.max(...arr.slice(k + 1))
            }

            k++;
        }
        return arr
    }
}
