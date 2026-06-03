// ============================================================
// SELECTION SORT
// หาตัวน้อยสุดในส่วนที่ยังไม่เรียง แล้วสลับไปวางหน้าสุด
// Time: O(n²) | Space: O(1)
// ============================================================

function selectionSort(arr) {
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    // สมมติตำแหน่งปัจจุบันเป็นตัวน้อยสุด
    let minIndex = i;

    // หาตัวที่น้อยกว่าใน subarray ที่เหลือ
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }

    // สลับตัวน้อยสุดมาวางที่ตำแหน่ง i
    if (minIndex !== i) {
      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
    }
  }

  return arr;
}

// ============================================================
// ทดสอบ
// ============================================================

const arr1 = [64, 25, 12, 22, 11];
console.log("Input:  ", arr1);
console.log("Sorted: ", selectionSort([...arr1]));
// Output: [11, 12, 22, 25, 64]

const arr2 = [5, 3, 1, 4, 2];
console.log("\nInput:  ", arr2);
console.log("Sorted: ", selectionSort([...arr2]));
// Output: [1, 2, 3, 4, 5]

// ============================================================
// Step-by-step visualization
// ============================================================

function selectionSortVerbose(arr) {
  const a = [...arr];
  const n = a.length;
  console.log("\n--- Step by Step ---");
  console.log("Start:", a);

  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;

    for (let j = i + 1; j < n; j++) {
      if (a[j] < a[minIndex]) {
        minIndex = j;
      }
    }

    if (minIndex !== i) {
      console.log(`รอบที่ ${i + 1}: ตัวน้อยสุด = ${a[minIndex]} (index ${minIndex}) → สลับกับ index ${i}`);
      [a[i], a[minIndex]] = [a[minIndex], a[i]];
      console.log("         →", [...a]);
    } else {
      console.log(`รอบที่ ${i + 1}: ตัวน้อยสุด = ${a[i]} อยู่ที่ตำแหน่งถูกต้องแล้ว`);
    }
  }

  return a;
}

selectionSortVerbose([5, 3, 1, 4, 2]);
