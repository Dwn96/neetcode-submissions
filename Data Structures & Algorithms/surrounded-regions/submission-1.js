class Solution {
    /**
     * @param {character[][]} board
     * @return {void} Do not return anything, modify board in-place instead.
     */
    solve(board) {
        const rows = board.length
        const cols = board[0].length
        const queue = []

        const directions = [
            [1,0],
            [-1,0],
            [0,1],
            [0,-1]
        ]

        for(let r = 0; r < rows; r++) {
            for(let c = 0; c < cols; c++) {
                if(
                    r===0 ||
                    r=== rows-1 ||
                    c === 0 ||
                    c === cols - 1
                ) {
                    if(board[r][c] === 'O') {
                        board[r][c] = 'S'
                        queue.push([r,c])
                    }
                }
            }
        }

        let head = 0

        while(queue.length > head) {
            const [r,c] = queue[head++]

            for(const [dr,dc] of directions) {
                const nr = r + dr
                const nc = c + dc

                if(
                    nr >= 0 &&
                    nr < rows &&
                    nc >= 0 &&
                    nc < cols &&
                    board[nr][nc] === 'O'
                ) {
                    board[nr][nc] = 'S'
                    queue.push([nr,nc])
                }
            }
        }

        for(let r = 0; r < rows; r++) {
            for(let c = 0; c < cols; c++) {
                if(board[r][c] === 'O') {
                    board[r][c] = 'X'
                }
                else if (board[r][c] === 'S') {
                    board[r][c] = 'O'
                }
            }
        }
    }
}
