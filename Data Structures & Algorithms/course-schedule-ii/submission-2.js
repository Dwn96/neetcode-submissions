class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses, prerequisites) {
        const graph = Array.from({length:numCourses}, () => [])

        for(const [course,prereq] of prerequisites) {
            graph[prereq].push(course)
        }
        const order = []
        const visited = new Set()
        const visiting = new Set()

        function dfs(course) {
            if(visiting.has(course)) return false
            if(visited.has(course)) return true
            

            visiting.add(course)

            for(const neighbour of graph[course]) {
                if(!dfs(neighbour)) return false
            }
            order.push(course)
            visiting.delete(course)
            visited.add(course)            
            return true
        }

        for(let course = 0; course < numCourses; course++) {
            if(!dfs(course)) return []
        }
        return order.reverse()
    }
}
