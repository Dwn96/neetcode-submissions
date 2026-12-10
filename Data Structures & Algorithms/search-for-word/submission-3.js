class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board, word) {
        const rows = board.length
        const cols = board[0].length
        const directions = [
            [1,0],
            [-1,0],
            [0,1],
            [0,-1]
        ]

        function dfs(r,c,i) {
            if(i === word.length-1) return true
            const char = board[r][c]            
            board[r][c] = '#'

            for(const [dr,dc] of directions) {
                const nr = r + dr
                const nc = c + dc

                if(
                    nr >= 0 && nr < rows &&
                    nc >= 0 && nc < cols &&
                    board[nr][nc] !== '#' &&
                    board[nr][nc] === word[i+1]
                ) {
                    if(dfs(nr,nc,i+1)) {
                        board[r][c] = char
                        return true
                    }
                }
            }
            board[r][c] = char
            return false           
        }

        for(let r = 0; r < rows; r++) {
            for(let c = 0; c < cols; c++) {
                if(board[r][c] === word[0] && dfs(r,c,0)) return true
            }
        }
        return false

    }
}
