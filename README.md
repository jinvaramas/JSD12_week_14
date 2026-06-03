# 📚 Data Structures and Algorithms (DSA) — JavaScript

> คู่มือเรียนรู้ Algorithm และ Data Structures ด้วย JavaScript

---

## 📂 สารบัญ (Table of Contents)

| # | หัวข้อ | โฟลเดอร์ |
|---|--------|----------|
| 1 | [Sorting Algorithms](#1-sorting-algorithms) | `01-sorting/` |
| 2 | [Binary Search](#2-binary-search) | `02-binary-search/` |
| 3 | [BFS & DFS](#3-bfs--dfs) | `03-bfs-dfs/` |
| 4 | [Time Complexity / Big-O Notation](#4-time-complexity--big-o-notation) | `04-big-o/` |

---

## 1. Sorting Algorithms

การเรียงลำดับข้อมูล เป็นพื้นฐานที่สำคัญที่สุดใน DSA

| Algorithm | Best | Average | Worst | Space |
|-----------|------|---------|-------|-------|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) |

📁 ดูโค้ดได้ที่: [01-sorting/](01-sorting/README.md)

---

## 2. Binary Search

ค้นหาข้อมูลใน **sorted array** โดยแบ่งครึ่งทุกรอบ → O(log n)

```
Array: [1, 3, 5, 7, 9, 11, 13]
Target: 7

Step 1: mid = index 3 → value 7 → FOUND! ✅
```

📁 ดูโค้ดได้ที่: [02-binary-search/](02-binary-search/README.md)

---

## 3. BFS & DFS

การท่องไปในกราฟหรือต้นไม้ (Graph / Tree Traversal)

- **BFS** (Breadth-First Search) — ค้นหาแบบกว้างก่อน ใช้ Queue
- **DFS** (Depth-First Search) — ค้นหาแบบลึกก่อน ใช้ Stack / Recursion

📁 ดูโค้ดได้ที่: [03-bfs-dfs/](03-bfs-dfs/README.md)

---

## 4. Time Complexity / Big-O Notation

วิธีวัดประสิทธิภาพของ Algorithm

```
O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!)
เร็วที่สุด ←————————————————————————————→ ช้าที่สุด
```

📁 ดูโค้ดได้ที่: [04-big-o/](04-big-o/README.md)

---

## 🚀 วิธีรันโค้ด

```bash
# ต้องติดตั้ง Node.js ก่อน
node 01-sorting/bubble-sort.js
node 02-binary-search/binary-search.js
node 03-bfs-dfs/bfs.js
node 04-big-o/examples.js
```

---

## 💡 Tips สำหรับการเรียน DSA

1. **เข้าใจก่อนจำ** — อ่าน README แต่ละหัวข้อให้เข้าใจ logic ก่อน
2. **เขียนเอง** — ลองเขียนโค้ดเองโดยไม่ดูเฉลย
3. **วิเคราะห์ complexity** — ทุกครั้งที่เขียน ให้คิด Big-O ด้วย
4. **ฝึกซ้ำๆ** — ทำแบบฝึกหัดเพิ่มเติมใน LeetCode / HackerRank
