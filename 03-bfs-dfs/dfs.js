// ============================================================
// DFS — Depth-First Search
// ค้นหาแบบลึกก่อน โดยใช้ Stack หรือ Recursion
// Time: O(V + E) | Space: O(V)
// ============================================================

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
// DFS แบบ Recursive
// ============================================================

function dfsRecursive(graph, node, visited = new Set(), result = []) {
  visited.add(node);
  result.push(node);

  for (const neighbor of graph[node]) {
    if (!visited.has(neighbor)) {
      dfsRecursive(graph, neighbor, visited, result);
    }
  }

  return result;
}

console.log("DFS Recursive จาก A:", dfsRecursive(graph, "A"));
// Output: ['A', 'B', 'D', 'E', 'C', 'F']  ← ลึกก่อน

// ============================================================
// DFS แบบ Iterative (ใช้ Stack)
// ============================================================

function dfsIterative(graph, start) {
  const visited = new Set();
  const stack = [start]; // ใช้ array เป็น Stack
  const result = [];

  while (stack.length > 0) {
    const node = stack.pop(); // pop จาก top (LIFO)

    if (!visited.has(node)) {
      visited.add(node);
      result.push(node);

      // push neighbors ลง stack (ลำดับจะกลับกันเล็กน้อย)
      for (const neighbor of graph[node]) {
        if (!visited.has(neighbor)) {
          stack.push(neighbor);
        }
      }
    }
  }

  return result;
}

console.log("DFS Iterative จาก A:", dfsIterative(graph, "A"));

// ============================================================
// DFS — หาว่ามีเส้นทางจาก A ถึง B ไหม
// ============================================================

function hasPath(graph, start, end, visited = new Set()) {
  if (start === end) return true;
  if (visited.has(start)) return false;

  visited.add(start);

  for (const neighbor of graph[start]) {
    if (hasPath(graph, neighbor, end, visited)) return true;
  }

  return false;
}

console.log("\nมีเส้นทาง A→F?", hasPath(graph, "A", "F")); // true
console.log("มีเส้นทาง D→F?", hasPath(graph, "D", "F")); // false

// ============================================================
// Tree Traversal (DFS Variants)
// Inorder / Preorder / Postorder
// ============================================================

class TreeNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

// สร้าง Binary Tree:
//       1
//      / \
//     2   3
//    / \
//   4   5

const root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);

// Preorder: Root → Left → Right
function preorder(node, result = []) {
  if (!node) return result;
  result.push(node.val);
  preorder(node.left, result);
  preorder(node.right, result);
  return result;
}

// Inorder: Left → Root → Right (ได้ผลลัพธ์ที่เรียงแล้วสำหรับ BST)
function inorder(node, result = []) {
  if (!node) return result;
  inorder(node.left, result);
  result.push(node.val);
  inorder(node.right, result);
  return result;
}

// Postorder: Left → Right → Root
function postorder(node, result = []) {
  if (!node) return result;
  postorder(node.left, result);
  postorder(node.right, result);
  result.push(node.val);
  return result;
}

console.log("\n--- Tree Traversal ---");
console.log("Tree:      1, (2: 4,5), (3)");
console.log("Preorder:  ", preorder(root));   // [1, 2, 4, 5, 3]
console.log("Inorder:   ", inorder(root));    // [4, 2, 5, 1, 3]
console.log("Postorder: ", postorder(root));  // [4, 5, 2, 3, 1]

// ============================================================
// BONUS: Detect Cycle in Graph (DFS)
// ============================================================

function hasCycle(graph) {
  const visited = new Set();
  const recursionStack = new Set();

  function dfsDetect(node) {
    visited.add(node);
    recursionStack.add(node);

    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        if (dfsDetect(neighbor)) return true;
      } else if (recursionStack.has(neighbor)) {
        return true; // เจอ cycle!
      }
    }

    recursionStack.delete(node);
    return false;
  }

  for (const node of Object.keys(graph)) {
    if (!visited.has(node)) {
      if (dfsDetect(node)) return true;
    }
  }

  return false;
}

const graphNoCycle = { A: ["B"], B: ["C"], C: [] };
const graphWithCycle = { A: ["B"], B: ["C"], C: ["A"] }; // C → A สร้าง cycle

console.log("\n--- Cycle Detection ---");
console.log("A→B→C (no cycle):", hasCycle(graphNoCycle));    // false
console.log("A→B→C→A (cycle):", hasCycle(graphWithCycle));   // true
