class LRUCache {
    /**
     * @param {number} capacity
     */

    cache: Map<number, number>;
    capacity: number;
    constructor(capacity: number) {
        this.cache = new Map();
        this.capacity = capacity
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key: number): number {
        if (!this.cache.has(key)) return -1
        this.switch(key)
        return this.cache.get(key)
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key: number, value: number): void {
        this.cache.delete(key);
        this.cache.set(key, value)
        if (this.cache.size > this.capacity) {
            this.cache.delete(this.cache.keys().next().value)
        }
    }

    switch(key: number): void {
            let assignBackValue = this.cache.get(key)
            this.cache.delete(key)
            this.cache.set(key, assignBackValue)

    }
}
