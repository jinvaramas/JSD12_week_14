// ============================================================
// BUBBLE SORT
// เปรียบเทียบ 2 ตัวติดกัน ถ้าซ้าย > ขวา ให้สลับที่
// Time: O(n²) | Space: O(1)
// ============================================================

function bubbleSort(arr) {
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;

    // แต่ละรอบ ตัวใหญ่สุดจะลอยไปท้าย → ไม่ต้องตรวจ n-i-1 ตัวท้ายแล้ว
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        // สลับที่
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }

    // ถ้าไม่มีการสลับเลยในรอบนี้ แสดงว่าเรียงเสร็จแล้ว
    if (!swapped) break;
  }

  return arr;
}

// ============================================================
// ทดสอบ
// ============================================================

const arr1 = [5, 3, 1, 4, 2];
console.log("Input:  ", arr1);
console.log("Sorted: ", bubbleSort([...arr1]));
// Output: [1, 2, 3, 4, 5]

const arr2 = [64, 34, 25, 12, 22, 11, 90];
console.log("\nInput:  ", arr2);
console.log("Sorted: ", bubbleSort([...arr2]));
// Output: [11, 12, 22, 25, 34, 64, 90]

const arr3 = [1, 2, 3, 4, 5]; // already sorted
console.log("\nInput:  ", arr3, "(already sorted)");
console.log("Sorted: ", bubbleSort([...arr3]));
// Output: [1, 2, 3, 4, 5] — จะใช้แค่ O(n) เพราะ swapped = false ตั้งแต่รอบแรก

// ============================================================
// Step-by-step visualization
// ============================================================

function bubbleSortVerbose(arr) {
  const a = [...arr];
  const n = a.length;
  console.log("\n--- Step by Step ---");
  console.log("Start:", a);

  for (let i = 0; i < n - 1; i++) {
    console.log(`\nรอบที่ ${i + 1}:`);
    let swapped = false;

    for (let j = 0; j < n - i - 1; j++) {
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        swapped = true;
        console.log(`  สลับ index ${j} กับ ${j + 1} →`, [...a]);
      }
    }

    if (!swapped) {
      console.log("  ไม่มีการสลับ → เรียงเสร็จแล้ว!");
      break;
    }
  }

  return a;
}

bubbleSortVerbose([5, 3, 1, 4, 2]);
