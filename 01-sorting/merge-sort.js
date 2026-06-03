// ============================================================
// MERGE SORT — Divide & Conquer
// แบ่ง array ครึ่ง → เรียงแต่ละส่วน → รวมกัน
// Time: O(n log n) ทุกกรณี | Space: O(n)
// ============================================================

function mergeSort(arr) {
  // Base case: array ที่มี 0 หรือ 1 ตัว ถือว่าเรียงแล้ว
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0;
  let j = 0;

  // เปรียบเทียบทีละตัว หยิบตัวน้อยกว่าใส่ result
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }

  // เพิ่มตัวที่เหลือ (ถ้ามี)
  return result.concat(left.slice(i)).concat(right.slice(j));
}

// ============================================================
// ทดสอบ
// ============================================================

const arr1 = [38, 27, 43, 3, 9, 82, 10];
console.log("Input:  ", arr1);
console.log("Sorted: ", mergeSort(arr1));
// Output: [3, 9, 10, 27, 38, 43, 82]

const arr2 = [5, 3, 1, 4, 2];
console.log("\nInput:  ", arr2);
console.log("Sorted: ", mergeSort(arr2));
// Output: [1, 2, 3, 4, 5]

// ============================================================
// ภาพการทำงานของ Merge Sort
// ============================================================

//           [5, 3, 1, 4, 2]
//          /               \
//       [5, 3, 1]          [4, 2]
//       /       \          /    \
//    [5, 3]    [1]       [4]   [2]
//    /    \
//  [5]   [3]
//
//  merge [5],[3]  → [3,5]
//  merge [3,5],[1] → [1,3,5]
//  merge [4],[2]   → [2,4]
//  merge [1,3,5],[2,4] → [1,2,3,4,5] ✅

console.log("\n--- Merge ตัวอย่าง ---");
console.log("merge([1,3,5], [2,4]) =", merge([1, 3, 5], [2, 4]));
