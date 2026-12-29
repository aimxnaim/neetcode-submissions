class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    subarraySum(nums: number[], k: number): number {
        let store = new Map<number, number>();
        store.set(0,1)
        // store.set(0,1);
        let prefix = 0; let output = 0
        for (const num of nums) {
            prefix += num
            output += store.get(prefix - k) ?? 0    // count matching earlier prefixes
            store.set(prefix, (store.get(prefix) ?? 0) + 1)

        }
        console.log(store)
        return output
    }
    // Map(7) { 3 => 1, 7 => 1, 14 => 2, 16 => 1, 13 => 1, 18 => 1, 20 => 1 }

}
