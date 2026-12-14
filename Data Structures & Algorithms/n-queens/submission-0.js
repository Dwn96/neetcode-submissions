class Solution {
    /**
     * @param {number} n
     * @return {string[][]}
     */
    solveNQueens(n) {
        const res = []
        const board = Array.from({ length: n }, () => Array(n).fill('.'))
        const diag1 = new Set()
        const diag2 = new Set()
        const cols = new Set()

        function backtrack(row) {
            if(row === n) {
                res.push(board.map((r) => r.join('')))
                return
            }

            for(let col = 0; col < n; col++) {
                const d1 = row - col
                const d2 = row + col

                if(diag1.has(d1) || diag2.has(d2) || cols.has(col)) {
                    continue
                }
                board[row][col] = 'Q'
                diag1.add(d1)
                diag2.add(d2)
                cols.add(col)

                backtrack(row+1)

                board[row][col] = '.'
                diag1.delete(d1)
                diag2.delete(d2)
                cols.delete(col)

            }
        }
        backtrack(0)
        return res
    }
}
