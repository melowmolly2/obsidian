---
type: concept
module: "[[MOC_06_Algorithm_Paradigms]]"
status: learning
time_avg: "O(n log n)"
time_worst: "O(n log n) / O(n^2)"
space: "O(1) - O(n)"
tags:
  - dsa/concept
  - sorting
---

# Các thuật toán Sắp xếp (Sorting Algorithms)

Quay lại: [[MOC_06_Algorithm_Paradigms]] | Tiếp theo: [[Binary_Search_Two_Pointers_Sliding_Window]]

> [!abstract] Định nghĩa cốt lõi
> Sắp xếp đưa dãy phần tử về thứ tự đơn điệu, giúp giảm bài toán tìm kiếm từ $O(n)$ xuống $O(\log n)$ và mở khóa kỹ thuật Two Pointers / Greedy. Mọi thuật toán sắp xếp dựa trên phép so sánh đều có cận dưới lý thuyết là **$\Omega(n \log n)$**.

---

## 1. Bảng so sánh toàn diện

| Thuật toán | Best | Average | Worst | Space | Stable? | Khi nào dùng? |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Insertion Sort** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | **Có** | Mảng nhỏ ($n \le 32$) hoặc gần như đã sắp xếp |
| **Selection Sort** | $O(n^2)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Không | Khi chi phí ghi/hoán đổi bộ nhớ rất đắt (tối đa $n-1$ lần swap) |
| **Bubble Sort** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | **Có** | Mục đích giảng dạy cơ bản |
| **Merge Sort** | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ | $O(n)$ | **Có** | Cần tính **ổn định**, sắp xếp Linked List, đếm cặp nghịch thế |
| **Quick Sort** | $O(n \log n)$ | $O(n \log n)$ | $O(n^2)$ | $O(\log n)$ | Không | Sắp xếp mảng trong RAM nhanh nhất thực tế (nhờ cache locality) |
| **Heap Sort** | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ | $O(1)$ | Không | Cần đảm bảo $O(n \log n)$ xấu nhất với bộ nhớ phụ $O(1)$ |
| **Counting / Radix Sort** | $O(n + k)$ | $O(n + k)$ | $O(n + k)$ | $O(n + k)$ | **Có** | Khóa là số nguyên trong miền giá trị nhỏ $k$ |

> [!tip] Tính ổn định (Stability) nghĩa là gì?
> Một thuật toán sắp xếp là **ổn định (Stable)** nếu hai phần tử có khóa bằng nhau giữ nguyên thứ tự tương đối ban đầu trước khi sắp xếp. Tính chất này cực kỳ quan trọng khi sắp xếp dữ liệu theo nhiều tiêu chí (ví dụ: sắp xếp theo tên trước, rồi sắp xếp theo điểm sau).

---

## 2. Code mẫu Merge Sort & Quick Sort (C++)

```cpp
#include <vector>
#include <cstdlib>
using namespace std;

// Merge Sort ổn định O(n log n)
void mergeSort(vector<int>& a, int l, int r) {
    if (l >= r) return;
    int mid = l + (r - l) / 2;
    mergeSort(a, l, mid);
    mergeSort(a, mid + 1, r);

    vector<int> temp;
    int i = l, j = mid + 1;
    while (i <= mid && j <= r) {
        if (a[i] <= a[j]) temp.push_back(a[i++]); // Dấu <= đảm bảo tính ổn định!
        else temp.push_back(a[j++]);
    }
    while (i <= mid) temp.push_back(a[i++]);
    while (j <= r) temp.push_back(a[j++]);
    for (int k = 0; k < (int)temp.size(); k++) a[l + k] = temp[k];
}

// Quick Sort với Pivot ngẫu nhiên tránh trường hợp xấu nhất O(n^2)
void quickSort(vector<int>& a, int l, int r) {
    if (l >= r) return;
    int pivot = a[l + rand() % (r - l + 1)];
    int i = l, j = r;
    while (i <= j) {
        while (a[i] < pivot) i++;
        while (a[j] > pivot) j--;
        if (i <= j) swap(a[i++], a[j--]);
    }
    quickSort(a, l, j);
    quickSort(a, i, r);
}
```
