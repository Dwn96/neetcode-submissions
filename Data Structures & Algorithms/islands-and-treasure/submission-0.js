class Solution {
    /**
     * @param {number[][]} grid
     */
    islandsAndTreasure(grid) {
        const rows = grid.length
        const cols = grid[0].length
        const queue = []

        for(let r = 0; r < rows; r++) {
            for(let c=0; c < cols; c++) {
                if(grid[r][c] ===  0) {
                    queue.push([r,c])
                }
            }
        }
        const directions = [
            [1,0],
            [-1,0],
            [0,1],
            [0,-1]
        ]
        let head = 0

        while(queue.length > head) {
            const [r,c] = queue[head++]

            for(const [dr,dc] of directions) {
                const nr = r + dr
                const nc = c + dc

                if(
                    nr < 0 ||
                    nr >= rows ||
                    nc < 0 ||
                    nc >= cols
                    ) {
                        continue
                    }

                 if(grid[nr][nc] !== 2147483647)   continue

                 grid[nr][nc] = grid[r][c] + 1
                 queue.push([nr,nc])
            }
        }
    }
}
