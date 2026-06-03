# 🔍 Binary Search

Binary Search คือ algorithm สำหรับค้นหาข้อมูลใน **sorted array** โดยแบ่งครึ่งทุกรอบ

> ⚠️ **สำคัญมาก**: Binary Search ใช้ได้เฉพาะกับ array ที่ **เรียงลำดับแล้วเท่านั้น!**

---

## ทำไมต้องใช้ Binary Search?

เปรียบเทียบกับ Linear Search (ค้นหาทีละตัว):

| ข้อมูล 1,000,000 ตัว | Linear Search | Binary Search |
|----------------------|---------------|---------------|
| ครั้งที่แย่ที่สุด | 1,000,000 ครั้ง | 20 ครั้ง |
| Time Complexity | O(n) | O(log n) |

> log₂(1,000,000) ≈ 20 — แค่ 20 ครั้งเพื่อหาข้อมูลใน 1 ล้านตัว!

---

## แนวคิดหลัก

1. กำหนด `left = 0`, `right = array.length - 1`
2. คำนวณ `mid = Math.floor((left + right) / 2)`
3. เปรียบเทียบ `arr[mid]` กับ `target`:
   - ถ้า `arr[mid] === target` → **เจอแล้ว!** ✅
   - ถ้า `arr[mid] < target` → target อยู่ฝั่งขวา → `left = mid + 1`
   - ถ้า `arr[mid] > target` → target อยู่ฝั่งซ้าย → `right = mid - 1`
4. ทำซ้ำจนเจอ หรือจนไม่มีตัวเหลือ

---

## ตัวอย่างการทำงาน

```
Array: [1, 3, 5, 7, 9, 11, 13, 15, 17, 19]
Index:  0  1  2  3  4   5   6   7   8   9
Target: 7

รอบที่ 1: left=0, right=9 → mid=4 → arr[4]=9
          9 > 7 → right = 3

รอบที่ 2: left=0, right=3 → mid=1 → arr[1]=3
          3 < 7 → left = 2

รอบที่ 3: left=2, right=3 → mid=2 → arr[2]=5
          5 < 7 → left = 3

รอบที่ 4: left=3, right=3 → mid=3 → arr[3]=7
          7 === 7 → FOUND at index 3! ✅
```

ใช้แค่ **4 ขั้นตอน** แทน 4 ขั้นตอนด้วย Linear Search ก็เจอ แต่ถ้า target = 19 (ท้าย array) Binary Search ยังใช้แค่ ~4 ขั้น ในขณะที่ Linear ต้อง 10 ขั้น

---

## Variants ของ Binary Search

| Variant | คำถาม |
|---------|-------|
| Classic | หา index ของ target |
| Find First | หา index แรกของ target (กรณีมีซ้ำ) |
| Find Last | หา index สุดท้ายของ target |
| Lower Bound | หา index แรกที่ `>= target` |
| Upper Bound | หา index แรกที่ `> target` |

---

## Time & Space Complexity

| | Complexity |
|---|---|
| Time Best | O(1) — เจอตอนตรวจ mid ครั้งแรก |
| Time Average/Worst | O(log n) |
| Space (Iterative) | O(1) |
| Space (Recursive) | O(log n) — call stack |

---

📄 ดูโค้ด: [binary-search.js](binary-search.js)
