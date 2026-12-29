class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {

        // Using hash map and sorting 
        let store = new Map<number, number>();
        for (const num of nums) {
            store.set(num, (store.get(num) ?? 0) + 1)
        }

        let newArray  = [...store]
                            .sort((a,b) => b[1] - a[1])
                            .map(([key]) => key)

        console.log(newArray)

        return newArray.splice(0,k)
    }
}
