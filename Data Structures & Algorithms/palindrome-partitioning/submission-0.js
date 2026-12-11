class Solution {
    /**
     * @param {string} s
     * @return {string[][]}
     */
    

    partition(s) {
        const res = []
        const curr = []

        function isPalindrome(s) {
        let i = 0
        let j = s.length-1

        while(i < j) {
            if(s[i] !== s[j]) return false
            i++
            j--
        }
        return true
    }

        function dfs(start) {
            if(start === s.length) {
                res.push([...curr])
                return
            }
            for(let i = start; i < s.length; i++) {
                const substr = s.slice(start, i+1)
                if(!isPalindrome(substr)) continue
                curr.push(substr)
                dfs(i+1)
                curr.pop()
            }
        }
        dfs(0)
        return res
    }
}
