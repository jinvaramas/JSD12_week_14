// ============================================================
// QUICK SORT — Divide & Conquer
// เลือก pivot แล้วแบ่ง: น้อยกว่า | pivot | มากกว่า
// Time: O(n log n) avg | O(n²) worst | Space: O(log n)
// ============================================================

// แบบที่ 1: Simple version (ใช้ memory เพิ่ม แต่อ่านง่าย)
function quickSort(arr) {
  if (arr.length <= 1) return arr;

  // เลือก pivot = ตัวกลาง (ช่วยลด worst case)
  const pivotIndex = Math.floor(arr.length / 2);
  const pivot = arr[pivotIndex];

  const left = arr.filter((x, i) => i !== pivotIndex && x <= pivot);
  const right = arr.filter((x, i) => i !== pivotIndex && x > pivot);

  return [...quickSort(left), pivot, ...quickSort(right)];
}

// ============================================================
// แบบที่ 2: In-place version (ประหยัด memory)
// ============================================================

function quickSortInPlace(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pivotIndex = partition(arr, low, high);
    quickSortInPlace(arr, low, pivotIndex - 1);
    quickSortInPlace(arr, pivotIndex + 1, high);
  }
  return arr;
}

function partition(arr, low, high) {
  const pivot = arr[high]; // เลือกตัวสุดท้ายเป็น pivot
  let i = low - 1;         // i ชี้ไปที่ตัวน้อยกว่าสุดท้าย

  for (let j = low; j < high; j++) {
    if (arr[j] <= pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }

  // วาง pivot ในตำแหน่งที่ถูกต้อง
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}

// ============================================================
// ทดสอบ
// ============================================================

const arr1 = [10, 7, 8, 9, 1, 5];
console.log("Input:          ", arr1);
console.log("Simple:         ", quickSort([...arr1]));
console.log("In-place:       ", quickSortInPlace([...arr1]));
// Output: [1, 5, 7, 8, 9, 10]

const arr2 = [5, 3, 1, 4, 2];
console.log("\nInput:          ", arr2);
console.log("Simple:         ", quickSort([...arr2]));
// Output: [1, 2, 3, 4, 5]

// ============================================================
// ทำไม Pivot selection สำคัญ?
// ============================================================

// Worst case: [1, 2, 3, 4, 5] กับ pivot = ตัวสุดท้าย
// แต่ละรอบ partition ได้ [empty] | pivot | [4 ตัว], [3 ตัว], ...
// → O(n²)

// วิธีแก้: เลือก pivot แบบ "median-of-three" หรือสุ่ม random

function randomPivotQuickSort(arr) {
  if (arr.length <= 1) return arr;

  // สุ่ม pivot แทนที่จะเลือกตัวแรก/ท้าย
  const pivotIndex = Math.floor(Math.random() * arr.length);
  const pivot = arr[pivotIndex];

  const left = arr.filter((x, i) => i !== pivotIndex && x <= pivot);
  const right = arr.filter((x, i) => i !== pivotIndex && x > pivot);

  return [...randomPivotQuickSort(left), pivot, ...randomPivotQuickSort(right)];
}

console.log("\nRandom pivot:", randomPivotQuickSort([5, 3, 1, 4, 2]));
