class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses, prerequisites) {
        const graph = Array.from({length: numCourses}, () => [])

        for(const [course,prereq] of prerequisites) {
            graph[prereq].push(course)
        }

        const visiting = new Set()
        const visited = new Set()

        function dfs(course) {
            if(visited.has(course)) return true
            if(visiting.has(course)) return false

            visiting.add(course)

            for(const neighbor of graph[course]) {
                if(!dfs(neighbor)) return false
            }

            visiting.delete(course)
            visited.add(course)
            return true
        }

        for(let course = 0; course < numCourses; course++) {
            if(!dfs(course)) return false
        }
        return true
    }
}
