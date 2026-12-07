class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums) {
        const curr = []
        const res = []
        const used = []

        function dfs() {
            if(curr.length === nums.length) {
                res.push([...curr])
                return
            }
            for(let i = 0; i < nums.length;i++) {
                if(used[i]) continue
                curr.push(nums[i])
                used[i] = true
                dfs()
                curr.pop()
                used[i] = false
            }
        }
        dfs()
        return res
    }
}
