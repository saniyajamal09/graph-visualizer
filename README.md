# Graph Algorithm Visualizer

An interactive platform to visualize graph and DSA algorithms step-by-step.

## Algorithms Included

| Algorithm | Category |
|---|---|
| BFS | Traversal |
| DFS | Traversal |
| Dijkstra | Shortest Path |
| A* Search | Shortest Path |
| Topological Sort | Ordering |
| Cycle Detection | Graph Properties |
| Prim's MST | Minimum Spanning Tree |
| Kruskal's MST | Minimum Spanning Tree |
| Kosaraju SCC | Strongly Connected Components |

## Setup

### 1. Install Node.js

Download and install from https://nodejs.org (LTS version recommended)

### 2. Install dependencies

```bash
cd graph-visualizer
npm install
```

### 3. Run the app

```bash
npm run dev
```

Open http://localhost:3000

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- React Flow (@xyflow/react)
- Zustand (state management)

## Features

- 9 algorithms with full step-by-step animation
- Play, pause, next, previous, reset controls
- Adjustable playback speed
- Live pseudocode highlighting
- Data structure display (queue, stack, priority queue, distance table, A* scores)
- Complexity info panel
- Directed / undirected toggle
- Weighted / unweighted toggle
- 3 sample graph presets (undirected, DAG, directed)
- Random graph generator
- Color-coded node and edge states
- MiniMap + pan/zoom
