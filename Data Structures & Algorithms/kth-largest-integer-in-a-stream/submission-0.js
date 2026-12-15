class MinHeap {
    constructor() {
        this.heap = []
    }

    peek() {
        return this.heap[0]
    }
    insert(num) {
        this.heap.push(num)
        this.siftUp(this.heap.length-1)
    }
    extractMin() {
        if(!this.heap.length) return null
        if(this.heap.length === 1) return this.heap.pop()
        const min = this.heap[0]
        this.heap[0] = this.heap.pop()
        this.siftDown(0)
        return min
    }
    siftUp(index) {
        while(index) {
            const parent = Math.floor((index-1)/2)
            if(this.heap[parent] <= this.heap[index]) break
            [this.heap[parent], this.heap[index]] = [this.heap[index], this.heap[parent]]
            index = parent
        }
    }

    siftDown(index) {
        const n = this.size()

        while(true) {
            let smallest = index
            const left = 2 * index + 1
            const right = 2 * index + 2 

            if(left < n && this.heap[left] < this.heap[smallest]) smallest = left
            if(right < n && this.heap[right] < this.heap[smallest]) smallest = right

            if(smallest === index) break

            [this.heap[smallest], this.heap[index]] = [this.heap[index], this.heap[smallest]]
            index = smallest
        }
    }

    size() {
        return this.heap.length
    }
}

class KthLargest {
    /**
     * @param {number} k
     * @param {number[]} nums
     */
    constructor(k, nums) {
        this.heap = new MinHeap()
        this.k =k

        for(const num of nums) {
            this.add(num)
        }
    }

    /**
     * @param {number} val
     * @return {number}
     */
    add(val) {
        this.heap.insert(val)
        if(this.heap.size() > this.k) {
            this.heap.extractMin()
        }
        return this.heap.peek()
    }
}
