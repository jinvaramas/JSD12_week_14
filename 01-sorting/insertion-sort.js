// ============================================================
// INSERTION SORT
// หยิบแต่ละตัว แล้วแทรกเข้าตำแหน่งที่ถูกต้องในส่วนที่เรียงแล้ว
// เหมือนเรียงไพ่ในมือ 🃏
// Time: O(n²) avg | O(n) best | Space: O(1)
// ============================================================

function insertionSort(arr) {
  const n = arr.length;

  for (let i = 1; i < n; i++) {
    const key = arr[i]; // ตัวที่จะแทรก
    let j = i - 1;

    // เลื่อนตัวที่ใหญ่กว่า key ไปทางขวา
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }

    // วาง key ในตำแหน่งที่ถูกต้อง
    arr[j + 1] = key;
  }

  return arr;
}

// ============================================================
// ทดสอบ
// ============================================================

const arr1 = [12, 11, 13, 5, 6];
console.log("Input:  ", arr1);
console.log("Sorted: ", insertionSort([...arr1]));
// Output: [5, 6, 11, 12, 13]

const arr2 = [5, 3, 1, 4, 2];
console.log("\nInput:  ", arr2);
console.log("Sorted: ", insertionSort([...arr2]));
// Output: [1, 2, 3, 4, 5]

// กรณี nearly sorted — Insertion Sort เก่งมาก
const arr3 = [1, 2, 3, 5, 4];
console.log("\nNearly sorted input:", arr3);
console.log("Sorted:", insertionSort([...arr3]));

// ============================================================
// Step-by-step visualization
// ============================================================

function insertionSortVerbose(arr) {
  const a = [...arr];
  const n = a.length;
  console.log("\n--- Step by Step ---");
  console.log("Start:", a);
  console.log("[  ] = ส่วนที่เรียงแล้ว\n");

  for (let i = 1; i < n; i++) {
    const key = a[i];
    let j = i - 1;

    console.log(`หยิบ key = ${key}`);

    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j];
      j--;
    }

    a[j + 1] = key;
    console.log(`แทรก ${key} → `, [...a]);
    console.log(`ส่วนที่เรียงแล้ว: [${a.slice(0, i + 1).join(", ")}]\n`);
  }

  return a;
}

insertionSortVerbose([5, 3, 1, 4, 2]);
