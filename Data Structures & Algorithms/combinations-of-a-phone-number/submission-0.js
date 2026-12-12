class Solution {
    /**
     * @param {string} digits
     * @return {string[]}
     */
    letterCombinations(digits) {
        if(!digits) return []
        const res = []
        const curr = []
        const map = {
            "2": "abc",
            "3": "def",
            "4": "ghi",
            "5": "jkl",
            "6": "mno",
            "7": "pqrs",
            "8": "tuv",
            "9": "wxyz"
        }

        function dfs(index) {
            if(index === digits.length) {
                res.push(curr.join(''))
                return
            }
            const letters = map[digits[index]]
            for(const letter of letters) {
                curr.push(letter)
                dfs(index+1)
                curr.pop()
            }
        }
        dfs(0)
        return res
    }
}
