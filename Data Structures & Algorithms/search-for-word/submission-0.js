class TrieNode {
    constructor() {
        this.isEnd = false
        this.children = {}
    }
}

class Solution {
    constructor() {
        this.root = new TrieNode()
    }
    insert(word) {
        let curr = this.root
        for(const char of word) {
            if(!curr.children[char]) {
                curr.children[char] = new TrieNode()
            }
            curr=curr.children[char]
        }
        curr.isEnd=true
    }
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board, word) {
        this.insert(word)
        const rows = board.length
        const cols = board[0].length

        function dfs(r,c,node) {
            const char = board[r][c]
            if(!node.children[char]) return false

            node = node.children[char]

            if(node.isEnd) {
                return true
            }
            board[r][c] = '#'

            const directions = [
                [-1, 0],
                [1,0],
                [0,1],
                [0,-1]
            ]
            for(const [dr,dc] of directions) {
                const nr = r + dr
                const nc = c + dc

                if(
                    nr >= 0 && nr < rows &&
                    nc >= 0 && nc < cols &&
                    board[nr][nc] !== '#'
                ) {
                    if(dfs(nr,nc,node)) return true
                }

            }
            board[r][c] = char
        }

        for(let r = 0; r < rows; r++) {
            for(let c = 0; c < cols; c++) {
                if(dfs(r,c,this.root)) return true
            }
        }
        return false
    }
}
