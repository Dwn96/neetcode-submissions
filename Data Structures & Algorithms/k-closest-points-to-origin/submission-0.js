class Solution {

    constructor() {
        this.pq = new MaxPriorityQueue(
            point => (point[0] ** 2 + point[1] ** 2)
        )
    }
    /**
     * @param {number[][]} points
     * @param {number} k
     * @return {number[][]}
     */
    kClosest(points, k) {
        for(const point of points) {
            this.pq.enqueue(point)

            if(this.pq.size() > k) {
                this.pq.dequeue()
            }
        }
        return this.pq.toArray()
    }

    
}
