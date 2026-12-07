class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        let sStore = this.storeMap(s);
        let tStore = this.storeMap(t)
        if(s.length !== t.length) return false;
        for(let i=0;i< t.length;i++){
            // store.set(s[i], i)
            if(!sStore.has(t[i])) return false
            if(sStore.get(t[i]) !== tStore.get(t[i])) return false
            // if(store.get(t[i]))
            // else return true
        }

        return true
    }

    storeMap(input: string): Map<string,number> {
        let store = new Map<string, number>();
        let count = 0;
        for (let i = 0; i < input.length; i++) {
            count = store.has(input[i]) ? (store.get(input[i]) + 1) : 1
            store.set(input[i], count)
        }

        return store
    }
}
