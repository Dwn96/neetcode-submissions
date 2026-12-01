class TrieNode {
    constructor() {
        this.isEnd = false
        this.children = {}
    }
}

class WordDictionary {
    constructor() {
        this.root = new TrieNode()
    }

    /**
     * @param {string} word
     * @return {void}
     */
    addWord(word) {
        let curr = this.root
        for(const char of word) {
            if(!curr.children[char]) {
                curr.children[char] = new TrieNode()
            }
            curr = curr.children[char]
        }
        curr.isEnd = true
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        function dfs(index, node) {
            if(index === word.length) {
                return node.isEnd
            }
            const char = word[index]

            if(char === '.') {
                for(const child of Object.values(node.children) ) {
                    if(dfs(index + 1, child)) {
                        return true
                    }
                }
                return false
            }
            if(!node.children[char]) return false
            return dfs(index+1, node.children[char])
        }     
        return dfs(0, this.root)
    }
}
