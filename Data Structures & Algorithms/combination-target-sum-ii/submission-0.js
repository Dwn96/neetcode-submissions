class Solution {
    /**
     * @param {number[]} candidates
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum2(candidates, target) {
        candidates.sort((a,b) => a-b)
        const curr = []
        const res = []

        function dfs(start,remaining) {
            if(remaining === 0) {
                res.push([...curr])
                return
            }

            for(let i = start; i < candidates.length; i++) {
                if(i > start && candidates[i] === candidates[i-1]) continue

                if(candidates[i] > remaining) break

                curr.push(candidates[i])
                dfs(i+1, remaining-candidates[i])
                curr.pop()
            }
        }
        dfs(0,target)
        return res
    }
}
