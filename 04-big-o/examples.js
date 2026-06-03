// ============================================================
// TIME COMPLEXITY EXAMPLES — Big-O Notation
// ดูผลลัพธ์ได้ด้วย: node 04-big-o/examples.js
// ============================================================

// ============================================================
// O(1) — Constant Time
// ============================================================

function getFirst(arr) {
  return arr[0]; // ไม่ว่า array จะยาวแค่ไหน ใช้เวลาเท่ากัน
}

function isEven(n) {
  return n % 2 === 0;
}

console.log("=== O(1) ===");
console.log(getFirst([1, 2, 3, 4, 5])); // 1
console.log(getFirst(new Array(1000000).fill(0))); // 0 (เร็วเท่ากัน!)

// ============================================================
// O(log n) — Logarithmic Time
// ============================================================

// Binary Search เป็น O(log n)
function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  let steps = 0;

  while (left <= right) {
    steps++;
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return { found: true, steps };
    else if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }

  return { found: false, steps };
}

console.log("\n=== O(log n) ===");
const arr1k = Array.from({ length: 1000 }, (_, i) => i);
const arr1m = Array.from({ length: 1000000 }, (_, i) => i);

console.log("n=1,000:     steps =", binarySearch(arr1k, 999).steps);
console.log("n=1,000,000: steps =", binarySearch(arr1m, 999999).steps);
// n เพิ่ม 1000x แต่ steps เพิ่มแค่ 2x!

// ============================================================
// O(n) — Linear Time
// ============================================================

function linearSearch(arr, target) {
  let steps = 0;
  for (const item of arr) {
    steps++;
    if (item === target) return { found: true, steps };
  }
  return { found: false, steps };
}

function sumArray(arr) {
  let sum = 0;
  for (const x of arr) sum += x;
  return sum;
}

console.log("\n=== O(n) ===");
console.log("n=1,000:     steps =", linearSearch(arr1k, 999).steps);
console.log("n=1,000,000: steps =", linearSearch(arr1m, 999999).steps);
// n เพิ่ม 1000x → steps เพิ่ม 1000x (linear!)

// ============================================================
// O(n log n) — Linearithmic Time
// ============================================================

// Merge Sort
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(a, b) {
  const result = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) result.push(a[i++]);
    else result.push(b[j++]);
  }
  return result.concat(a.slice(i)).concat(b.slice(j));
}

console.log("\n=== O(n log n) ===");
const unsorted = [5, 2, 8, 1, 9, 3, 7, 4, 6];
console.log("Input: ", unsorted);
console.log("Sorted:", mergeSort(unsorted));

// ============================================================
// O(n²) — Quadratic Time
// ============================================================

function findAllPairs(arr) {
  const pairs = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      pairs.push([arr[i], arr[j]]);
    }
  }
  return pairs;
}

function hasDuplicate_ON2(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) return true;
    }
  }
  return false;
}

// O(n) version — ดีกว่ามาก!
function hasDuplicate_ON(arr) {
  const seen = new Set();
  for (const x of arr) {
    if (seen.has(x)) return true;
    seen.add(x);
  }
  return false;
}

console.log("\n=== O(n²) vs O(n) ===");
console.log("findAllPairs([1,2,3]):", findAllPairs([1, 2, 3]));
console.log("hasDuplicate [1,2,3,2] (O(n²)):", hasDuplicate_ON2([1, 2, 3, 2]));
console.log("hasDuplicate [1,2,3,2] (O(n)) :", hasDuplicate_ON([1, 2, 3, 2]));

// ============================================================
// O(2ⁿ) — Exponential Time (อันตราย!)
// ============================================================

// Fibonacci แบบ naive — O(2ⁿ) ❌
function fibSlow(n) {
  if (n <= 1) return n;
  return fibSlow(n - 1) + fibSlow(n - 2);
}

// Fibonacci แบบ Memoization — O(n) ✅
function fibFast(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;
  memo[n] = fibFast(n - 1, memo) + fibFast(n - 2, memo);
  return memo[n];
}

console.log("\n=== O(2ⁿ) vs O(n) ===");
console.log("fib(10) slow:", fibSlow(10));
console.log("fib(10) fast:", fibFast(10));
console.log("fib(40) fast:", fibFast(40));  // เร็วมาก
// fibSlow(40) จะใช้เวลานานมาก!

// ============================================================
// SPACE COMPLEXITY examples
// ============================================================

function createArray(n) {
  return new Array(n).fill(0); // O(n) space
}

function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1); // O(n) space (call stack)
}

function factorialLoop(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result; // O(1) space
}

console.log("\n=== Space Complexity ===");
console.log("factorial(5) recursive:", factorial(5));   // O(n) space
console.log("factorial(5) iterative:", factorialLoop(5)); // O(1) space

// ============================================================
// สรุป: Algorithm สำหรับ use cases ต่างๆ
// ============================================================

console.log("\n=== Summary ===");
console.log(`
Use Case                    → Best Algorithm     → Time
─────────────────────────────────────────────────────────
ค้นหาใน unsorted array      → Linear Search      → O(n)
ค้นหาใน sorted array        → Binary Search      → O(log n)
เรียงลำดับข้อมูล             → Merge/Quick Sort   → O(n log n)
ตรวจหา duplicate            → Set                → O(n)
หาเส้นทางสั้นสุด             → BFS               → O(V+E)
ท่องกราฟทุก node             → DFS               → O(V+E)
`);
