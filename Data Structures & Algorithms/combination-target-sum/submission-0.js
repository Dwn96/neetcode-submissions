class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @returns {number[][]}
     */
    combinationSum(nums, target) {
        let res = []
        let curr = []

        function dfs(start,sum) {
            if(sum === target) {
                res.push([...curr])
                return
            }
            if(sum > target) return

            for(let i = start; i < nums.length;i++) {
                curr.push(nums[i])
                dfs(i, sum + nums[i])
                curr.pop()
            }
        }
        dfs(0,0)
        return res
    }
}
