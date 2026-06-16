export type ComplexityInfo = {
  time: string;
  space: string;
  description: string;
  category: string;
  requiresWeighted?: boolean;
  requiresDirected?: boolean;
  requiresUndirected?: boolean;
  requiresTarget?: boolean;
};

export const COMPLEXITIES: Record<string, ComplexityInfo> = {
  bfs: {
    time: "O(V + E)",
    space: "O(V)",
    description:
      "Explores all nodes level by level using a queue. Finds shortest path in unweighted graphs.",
    category: "Graph Traversal",
  },
  dfs: {
    time: "O(V + E)",
    space: "O(V)",
    description:
      "Explores as deep as possible before backtracking. Uses recursion or explicit stack.",
    category: "Graph Traversal",
  },
  dijkstra: {
    time: "O((V + E) log V)",
    space: "O(V)",
    description:
      "Finds shortest paths from source to all nodes. Requires non-negative weights.",
    category: "Shortest Path",
    requiresWeighted: true,
  },
  astar: {
    time: "O(E log V) (heuristic dependent)",
    space: "O(V)",
    description:
      "Guided shortest path with heuristic. Faster than Dijkstra with good heuristic.",
    category: "Shortest Path",
    requiresWeighted: true,
    requiresTarget: true,
  },
  topologicalSort: {
    time: "O(V + E)",
    space: "O(V)",
    description:
      "Linear ordering of vertices in a DAG. Only valid for directed acyclic graphs.",
    category: "Ordering",
    requiresDirected: true,
  },
  cycleDetection: {
    time: "O(V + E)",
    space: "O(V)",
    description:
      "Detects cycles using DFS and recursion stack (directed) or parent tracking (undirected).",
    category: "Graph Properties",
  },
  prim: {
    time: "O(E log V)",
    space: "O(V + E)",
    description:
      "Greedy MST algorithm that grows from a start node, adding the cheapest edge each step.",
    category: "Minimum Spanning Tree",
    requiresUndirected: true,
    requiresWeighted: true,
  },
  kruskal: {
    time: "O(E log E)",
    space: "O(V)",
    description:
      "Greedy MST algorithm that sorts edges globally and uses DSU to avoid cycles.",
    category: "Minimum Spanning Tree",
    requiresUndirected: true,
    requiresWeighted: true,
  },
  kosaraju: {
    time: "O(V + E)",
    space: "O(V + E)",
    description:
      "Finds all Strongly Connected Components using two DFS passes on original and reversed graph.",
    category: "SCC",
    requiresDirected: true,
  },
};

export const ALGORITHM_LABELS: Record<string, string> = {
  bfs: "BFS",
  dfs: "DFS",
  dijkstra: "Dijkstra",
  astar: "A* Search",
  topologicalSort: "Topological Sort",
  cycleDetection: "Cycle Detection",
  prim: "Prim's MST",
  kruskal: "Kruskal's MST",
  kosaraju: "Kosaraju SCC",
};
