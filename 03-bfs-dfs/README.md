# 🌐 BFS & DFS — Graph/Tree Traversal

การท่องผ่าน (Traverse) กราฟหรือต้นไม้มีหลักการพื้นฐาน 2 แบบ: **BFS** และ **DFS**

---

## โครงสร้างข้อมูลที่ต้องรู้ก่อน

### Graph (กราฟ)
กราฟประกอบด้วย **Node (Vertex)** และ **Edge (เส้นเชื่อม)**

```
     A
    / \
   B   C
  / \   \
 D   E   F
```

ในโค้ด มักเก็บเป็น **Adjacency List**:
```js
const graph = {
  A: ['B', 'C'],
  B: ['D', 'E'],
  C: ['F'],
  D: [],
  E: [],
  F: []
}
```

---

## BFS — Breadth-First Search (กว้างก่อน) 🌊

**แนวคิด:** ค้นหาแบบกว้างก่อน — ดูทุก neighbor ของ node ปัจจุบันก่อน แล้วค่อยลงไปลึกกว่า

**ใช้:** Queue (FIFO) — First In First Out

```
กราฟ:        BFS จาก A:
    A           Queue: [A]
   / \          Visit A → Queue: [B, C]
  B   C         Visit B → Queue: [C, D, E]
 / \   \        Visit C → Queue: [D, E, F]
D   E   F       Visit D → Queue: [E, F]
                Visit E → Queue: [F]
                Visit F → Queue: []

ลำดับ: A → B → C → D → E → F
```

**เหมาะกับ:**
- หาเส้นทางสั้นที่สุด (Shortest Path) ใน unweighted graph
- ตรวจสอบว่า node 2 ตัวเชื่อมถึงกันได้ไหม
- Level-order traversal ใน tree

---

## DFS — Depth-First Search (ลึกก่อน) 🏔️

**แนวคิด:** เดินลึกลงไปสุดทางก่อน แล้วค่อย backtrack กลับมาลองเส้นอื่น

**ใช้:** Stack (LIFO) หรือ Recursion

```
กราฟ:        DFS จาก A (recursive):
    A           Visit A → ไป B
   / \          Visit B → ไป D
  B   C         Visit D → (ไม่มี neighbor) backtrack
 / \   \        backtrack ที่ B → ไป E
D   E   F       Visit E → (ไม่มี neighbor) backtrack
                backtrack ที่ A → ไป C
                Visit C → ไป F
                Visit F → done

ลำดับ: A → B → D → E → C → F
```

**เหมาะกับ:**
- หา path ทุกเส้นทาง
- Topological Sort
- Cycle detection
- Maze solving
- Tree traversals (Inorder, Preorder, Postorder)

---

## เปรียบเทียบ BFS vs DFS

| | BFS | DFS |
|--|-----|-----|
| Data Structure | Queue | Stack / Recursion |
| ลำดับการท่อง | กว้างก่อน (level by level) | ลึกก่อน |
| หาเส้นทางสั้นสุด | ✅ ใช่ (unweighted) | ❌ ไม่รับประกัน |
| Memory | O(w) — w = ความกว้าง max | O(h) — h = ความสูง tree |
| เหมาะกับ tree กว้างๆ | ❌ ใช้ memory มาก | ✅ ดีกว่า |
| เหมาะกับ tree ลึกๆ | ✅ ดีกว่า | ❌ อาจ stack overflow |

---

## Tree Traversal Orders (DFS variants)

```
      1
     / \
    2   3
   / \
  4   5

Inorder   (Left → Root → Right): 4, 2, 5, 1, 3
Preorder  (Root → Left → Right): 1, 2, 4, 5, 3
Postorder (Left → Right → Root): 4, 5, 2, 3, 1
```

---

## Time & Space Complexity

| Algorithm | Time | Space |
|-----------|------|-------|
| BFS | O(V + E) | O(V) |
| DFS | O(V + E) | O(V) |

V = จำนวน Vertices (nodes), E = จำนวน Edges

---

📄 ดูโค้ด: [bfs.js](bfs.js) | [dfs.js](dfs.js)
