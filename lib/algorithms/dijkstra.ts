import { Algorithm } from "./types"

export const dijkstra: Algorithm = {
  id: "7",
  name: "Dijkstra's Algorithm",
  slug: "dijkstra",
  category: "Graph",
  difficulty: "Medium",
  description: "A graph search algorithm that finds the shortest path between nodes in a weighted graph with non-negative edge weights.",
  overview: `Dijkstra's Algorithm finds the shortest paths from a source node to all other nodes in a weighted graph. It uses a greedy approach by always selecting the unvisited node with the smallest distance.

**How it works:**
1. Set source distance to 0, others to infinity
2. Select unvisited node with minimum distance
3. Update distances to its neighbors
4. Mark node as visited
5. Repeat until all nodes visited

**Use Cases:**
- GPS navigation systems
- Network routing protocols
- Social network analysis
- Game pathfinding`,
  timeComplexity: {
    best: "O((V + E) log V)",
    average: "O((V + E) log V)",
    worst: "O(V²)"
  },
  spaceComplexity: "O(V)",
  codeSnippets: [
    {
      language: "javascript",
      label: "JavaScript",
      code: `function dijkstra(graph, source) {
  const n = graph.length;
  const distances = Array(n).fill(Infinity);
  const visited = Array(n).fill(false);
  distances[source] = 0;
  
  for (let i = 0; i < n - 1; i++) {
    // Find minimum distance vertex
    let minDist = Infinity;
    let minIndex = -1;
    
    for (let v = 0; v < n; v++) {
      if (!visited[v] && distances[v] < minDist) {
        minDist = distances[v];
        minIndex = v;
      }
    }
    
    if (minIndex === -1) break;
    visited[minIndex] = true;
    
    // Update distances
    for (let v = 0; v < n; v++) {
      if (!visited[v] && graph[minIndex][v] !== Infinity &&
          distances[minIndex] + graph[minIndex][v] < distances[v]) {
        distances[v] = distances[minIndex] + graph[minIndex][v];
      }
    }
  }
  
  return distances;
}

// Example usage
const graph = [
  [0, 4, 0, 0, 0, 0, 0, 8, 0],
  [4, 0, 8, 0, 0, 0, 0, 11, 0],
  [0, 8, 0, 7, 0, 4, 0, 0, 2]
];
console.log(dijkstra(graph, 0));`
    },
    {
      language: "python",
      label: "Python",
      code: `def dijkstra(graph, source):
    n = len(graph)
    distances = [float('inf')] * n
    visited = [False] * n
    distances[source] = 0
    
    for _ in range(n - 1):
        # Find minimum distance vertex
        min_dist = float('inf')
        min_index = -1
        
        for v in range(n):
            if not visited[v] and distances[v] < min_dist:
                min_dist = distances[v]
                min_index = v
        
        if min_index == -1:
            break
        
        visited[min_index] = True
        
        # Update distances
        for v in range(n):
            if (not visited[v] and graph[min_index][v] != float('inf') and
                distances[min_index] + graph[min_index][v] < distances[v]):
                distances[v] = distances[min_index] + graph[min_index][v]
    
    return distances

# Example usage
INF = float('inf')
graph = [
    [0, 4, INF, INF, INF],
    [4, 0, 8, INF, INF],
    [INF, 8, 0, 7, INF]
]
print(dijkstra(graph, 0))`
    },
    {
      language: "java",
      label: "Java",
      code: `public class Dijkstra {
    static final int INF = Integer.MAX_VALUE;
    
    public static int[] dijkstra(int[][] graph, int source) {
        int n = graph.length;
        int[] distances = new int[n];
        boolean[] visited = new boolean[n];
        
        Arrays.fill(distances, INF);
        distances[source] = 0;
        
        for (int i = 0; i < n - 1; i++) {
            int minDist = INF;
            int minIndex = -1;
            
            for (int v = 0; v < n; v++) {
                if (!visited[v] && distances[v] < minDist) {
                    minDist = distances[v];
                    minIndex = v;
                }
            }
            
            if (minIndex == -1) break;
            visited[minIndex] = true;
            
            for (int v = 0; v < n; v++) {
                if (!visited[v] && graph[minIndex][v] != INF &&
                    distances[minIndex] + graph[minIndex][v] < distances[v]) {
                    distances[v] = distances[minIndex] + graph[minIndex][v];
                }
            }
        }
        
        return distances;
    }
}`
    },
    {
      language: "cpp",
      label: "C++",
      code: `#include <iostream>
#include <vector>
#include <limits>
using namespace std;

const int INF = numeric_limits<int>::max();

vector<int> dijkstra(vector<vector<int>>& graph, int source) {
    int n = graph.size();
    vector<int> distances(n, INF);
    vector<bool> visited(n, false);
    distances[source] = 0;
    
    for (int i = 0; i < n - 1; i++) {
        int minDist = INF;
        int minIndex = -1;
        
        for (int v = 0; v < n; v++) {
            if (!visited[v] && distances[v] < minDist) {
                minDist = distances[v];
                minIndex = v;
            }
        }
        
        if (minIndex == -1) break;
        visited[minIndex] = true;
        
        for (int v = 0; v < n; v++) {
            if (!visited[v] && graph[minIndex][v] != INF &&
                distances[minIndex] + graph[minIndex][v] < distances[v]) {
                distances[v] = distances[minIndex] + graph[minIndex][v];
            }
        }
    }
    
    return distances;
}

int main() {
    vector<vector<int>> graph = {
        {0, 4, INF, INF, INF},
        {4, 0, 8, INF, INF},
        {INF, 8, 0, 7, INF}
    };
    
    vector<int> result = dijkstra(graph, 0);
    for (int dist : result) {
        cout << dist << " ";
    }
    
    return 0;
}`
    }
  ]
}
