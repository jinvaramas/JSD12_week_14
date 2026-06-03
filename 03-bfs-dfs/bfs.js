// ============================================================
// BFS — Breadth-First Search
// ค้นหาแบบกว้างก่อน โดยใช้ Queue
// Time: O(V + E) | Space: O(V)
// ============================================================

// Graph แบบ Adjacency List
const graph = {
  A: ["B", "C"],
  B: ["D", "E"],
  C: ["F"],
  D: [],
  E: [],
  F: [],
};

//        A
//       / \
//      B   C
//     / \   \
//    D   E   F

// ============================================================
// BFS — Graph Traversal
// ============================================================

function bfs(graph, start) {
  const visited = new Set();
  const queue = [start]; // ใช้ array เป็น Queue
  const result = [];

  visited.add(start);

  while (queue.length > 0) {
    const node = queue.shift(); // dequeue (FIFO)
    result.push(node);

    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor); // enqueue
      }
    }
  }

  return result;
}

console.log("BFS จาก A:", bfs(graph, "A"));
// Output: ['A', 'B', 'C', 'D', 'E', 'F']  ← กว้างก่อน (level by level)

// ============================================================
// BFS — Shortest Path (เส้นทางสั้นสุด)
// ============================================================

function bfsShortestPath(graph, start, end) {
  if (start === end) return [start];

  const visited = new Set([start]);
  // queue เก็บ [node, path_มาถึง_node]
  const queue = [[start, [start]]];

  while (queue.length > 0) {
    const [node, path] = queue.shift();

    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        const newPath = [...path, neighbor];

        if (neighbor === end) return newPath; // เจอปลายทางแล้ว!

        visited.add(neighbor);
        queue.push([neighbor, newPath]);
      }
    }
  }

  return null; // ไม่มีเส้นทาง
}

const graphWithPaths = {
  A: ["B", "C"],
  B: ["D", "E"],
  C: ["F"],
  D: ["G"],
  E: [],
  F: ["G"],
  G: [],
};

console.log("\nGraph with paths:");
console.log("A→B→D→G และ A→C→F→G");
console.log("Shortest path A→G:", bfsShortestPath(graphWithPaths, "A", "G"));
// Output: ['A', 'B', 'D', 'G'] หรือ ['A', 'C', 'F', 'G'] (ความยาวเท่ากัน)

// ============================================================
// BFS — Level by Level (ใช้กับ Tree)
// ============================================================

function bfsLevels(graph, start) {
  const visited = new Set([start]);
  let currentLevel = [start];
  const levels = [];

  while (currentLevel.length > 0) {
    levels.push([...currentLevel]);
    const nextLevel = [];

    for (const node of currentLevel) {
      for (const neighbor of graph[node]) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          nextLevel.push(neighbor);
        }
      }
    }

    currentLevel = nextLevel;
  }

  return levels;
}

console.log("\nBFS Levels จาก A:");
const levels = bfsLevels(graph, "A");
levels.forEach((level, i) => console.log(`Level ${i}: [${level.join(", ")}]`));
// Level 0: [A]
// Level 1: [B, C]
// Level 2: [D, E, F]

// ============================================================
// Step-by-step visualization
// ============================================================

function bfsVerbose(graph, start) {
  const visited = new Set();
  const queue = [start];
  visited.add(start);

  console.log("\n--- BFS Step by Step ---");
  console.log(`เริ่มที่ ${start}`);
  console.log(`Queue: [${queue}]`);

  while (queue.length > 0) {
    const node = queue.shift();
    console.log(`\nDequeue: ${node}`);
    console.log(`Visit node: ${node}`);

    const neighbors = graph[node].filter((n) => !visited.has(n));
    for (const neighbor of neighbors) {
      visited.add(neighbor);
      queue.push(neighbor);
    }

    console.log(`Queue: [${queue.join(", ")}]`);
  }
}

bfsVerbose(graph, "A");
