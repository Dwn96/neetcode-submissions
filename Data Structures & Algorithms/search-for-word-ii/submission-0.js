class TrieNode {
    constructor() {
        this.isEnd = false
        this.children = {}
    }
}

class Trie {
    constructor() {
        this.root = new TrieNode()
    }

    insert(word) {
        let curr = this.root
        for(const char of word) {
            if(!curr.children[char]) {
                curr.children[char] = new TrieNode()
            }
            curr = curr.children[char]
        }
        curr.isEnd = true
    }

}

class Solution {
    /**
     * @param {character[][]} board
     * @param {string[]} words
     * @return {string[]}
     */
    constructor() {
        this.trie = new Trie()
    }

    findWords(board, words) {
        for(const word of words) {
            this.trie.insert(word)
        }

        const rows = board.length
        const cols = board[0].length
        const res = []

        function dfs(r,c,node,path) {
            const char = board[r][c]

            if(!node.children[char]) return

            node = node.children[char]
            path += char

            if(node.isEnd) {
                res.push(path)
                node.isEnd = false
            }

            board[r][c] = '#'

            const directions = [
                [0,1],
                [0,-1],
                [1,0],
                [-1,0]
            ]

            for(const [dr,dc] of directions) {
                const nr = r + dr
                const nc = c + dc

                if(
                    nr >= 0 && nr < rows &&
                    nc >= 0 && nc < cols &&
                    board[nr][nc] !== '#'
                ) {
                    dfs(nr,nc,node,path)
                }
            }
            board[r][c] = char
        }

        for(let r = 0; r< rows;r++) {
            for(let c = 0; c < cols; c++) {
                dfs(r,c, this.trie.root, "")
            }
        }
        return res
    }
}
