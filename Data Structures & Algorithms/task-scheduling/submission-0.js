class Solution {
    /**
     * @param {character[]} tasks
     * @param {number} n
     * @return {number}
     */
    leastInterval(tasks, n) {
        const freq = {}
        for(const task of tasks) {
            freq[task] = (freq[task] || 0) + 1
        }
        const queue = []
        const pq = new MaxPriorityQueue()
        for(const count of Object.values(freq)) {
            pq.enqueue(count)
        }
        let cycle = 0
        while(!pq.isEmpty() || queue.length) {
            cycle++
            if(!pq.isEmpty()) {
                const count = pq.dequeue() - 1
                if(count > 0) {
                    queue.push([count, cycle + n])   
                }
            }

            if(queue.length && queue[0][1] === cycle) {
                const [count] = queue.shift()
                pq.enqueue(count)
            }
        }
        return cycle
    }
    
}
