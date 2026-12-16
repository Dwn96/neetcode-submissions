class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones) {
        const pq = new MaxPriorityQueue()
        for(const stone of stones) {
            pq.enqueue(stone)
        }
        
        while(pq.size() > 1) {
            const y = pq.dequeue()
            const x = pq.dequeue()

            if(x !== y) {
                pq.enqueue(y-x)
            }
        }

        return pq.size() === 0 ? 0 : pq.front()

    }
}
