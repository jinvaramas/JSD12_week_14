// ============================================================
// BINARY SEARCH
// ค้นหาใน sorted array โดยแบ่งครึ่งทุกรอบ
// Time: O(log n) | Space: O(1) iterative / O(log n) recursive
// ============================================================

// แบบที่ 1: Iterative (แนะนำ — ประหยัด memory กว่า)
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid; // คืน index ที่เจอ
    } else if (arr[mid] < target) {
      left = mid + 1; // target อยู่ฝั่งขวา
    } else {
      right = mid - 1; // target อยู่ฝั่งซ้าย
    }
  }

  return -1; // ไม่เจอ
}

// แบบที่ 2: Recursive
function binarySearchRecursive(arr, target, left = 0, right = arr.length - 1) {
  if (left > right) return -1; // base case: ไม่เจอ

  const mid = Math.floor((left + right) / 2);

  if (arr[mid] === target) return mid;
  if (arr[mid] < target) return binarySearchRecursive(arr, target, mid + 1, right);
  return binarySearchRecursive(arr, target, left, mid - 1);
}

// ============================================================
// ทดสอบ
// ============================================================

const sortedArr = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];

console.log("Array:", sortedArr);
console.log("ค้นหา 7  → index:", binarySearch(sortedArr, 7));   // 3
console.log("ค้นหา 13 → index:", binarySearch(sortedArr, 13));  // 6
console.log("ค้นหา 1  → index:", binarySearch(sortedArr, 1));   // 0
console.log("ค้นหา 19 → index:", binarySearch(sortedArr, 19));  // 9
console.log("ค้นหา 4  → index:", binarySearch(sortedArr, 4));   // -1 (ไม่เจอ)

console.log("\n--- Recursive ---");
console.log("ค้นหา 7  → index:", binarySearchRecursive(sortedArr, 7));
console.log("ค้นหา 4  → index:", binarySearchRecursive(sortedArr, 4));

// ============================================================
// Step-by-step visualization
// ============================================================

function binarySearchVerbose(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  let step = 1;

  console.log(`\n--- ค้นหา ${target} ใน [${arr}] ---`);

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    console.log(`รอบที่ ${step}: left=${left}, right=${right}, mid=${mid}, arr[mid]=${arr[mid]}`);

    if (arr[mid] === target) {
      console.log(`✅ เจอแล้ว! index = ${mid}`);
      return mid;
    } else if (arr[mid] < target) {
      console.log(`  ${arr[mid]} < ${target} → ค้นหาทางขวา`);
      left = mid + 1;
    } else {
      console.log(`  ${arr[mid]} > ${target} → ค้นหาทางซ้าย`);
      right = mid - 1;
    }

    step++;
  }

  console.log(`❌ ไม่เจอ ${target}`);
  return -1;
}

binarySearchVerbose([1, 3, 5, 7, 9, 11, 13, 15, 17, 19], 7);
binarySearchVerbose([1, 3, 5, 7, 9, 11, 13, 15, 17, 19], 6);

// ============================================================
// BONUS: Find First and Last position (variant ที่พบบ่อยใน interview)
// ============================================================

// หา index แรกของ target (กรณีมีค่าซ้ำ)
function findFirst(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  let result = -1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      result = mid;
      right = mid - 1; // ยังค้นหาต่อทางซ้ายเพื่อหาตัวแรก
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return result;
}

// หา index สุดท้ายของ target
function findLast(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  let result = -1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      result = mid;
      left = mid + 1; // ยังค้นหาต่อทางขวาเพื่อหาตัวสุดท้าย
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return result;
}

const arrWithDups = [1, 2, 2, 2, 3, 4, 5];
console.log("\n--- Find First & Last ---");
console.log("Array:", arrWithDups);
console.log("findFirst(2):", findFirst(arrWithDups, 2)); // 1
console.log("findLast(2):", findLast(arrWithDups, 2));   // 3
