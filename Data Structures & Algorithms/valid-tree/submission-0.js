class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {boolean}
     */
    validTree(n, edges) {
        if(edges.length !== n-1) return false
        const adj = Array.from({length:n}, () => [])

        for(const [u,v] of edges) {
            adj[u].push(v)
            adj[v].push(u)
        }

        const visited = new Set()

        function dfs(node) {
            visited.add(node)
            for(const neighbour of adj[node]) {
                if(visited.has(neighbour)) continue
                dfs(neighbour)
            }
        }

        dfs(0)

        return visited.size === n
    }
}
