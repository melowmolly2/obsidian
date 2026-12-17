---
title: Chương 3 - Mảng, Xâu ký tự và Thuật toán cơ bản
tags:
  - mon-hoc/nhap-mon-lap-trinh
  - mang-va-xau
  - thuat-toan-co-ban
created: 2026-12-16
---

[[Chương 2 - Cấu trúc rẽ nhánh, Vòng lặp và Hàm|← Chương trước]] | [[MOC - Nhập môn Lập trình|MOC]]

# Chương 3: Mảng, Xâu ký tự & Thuật toán cơ bản

> [!abstract] Trọng tâm
> Hiểu bản chất lưu trữ liên tiếp trong RAM của mảng 1D/2D, cài đặt thành thạo tìm kiếm & sắp xếp sơ cấp, kỹ thuật mảng cộng dồn/tần suất, và xử lý xâu ký tự an toàn trong C/C++ lẫn Python.

---

## 1. Mảng một chiều & Hai chiều (Arrays)

### 1.1. Bố cục bộ nhớ liên tiếp (Contiguous Memory)
- Các phần tử `a[0], a[1], ..., a[n-1]` nằm sát nhau liên tiếp trên RAM.
- Công thức truy cập ngẫu nhiên $O(1)$:
  $$\text{addr}(a[i]) = \text{addr}(a[0]) + i \times \text{sizeof}(\text{T})$$
- **Mảng 2 chiều `a[R][C]` (Row-major order)**: C/C++ lưu hết hàng `0` rồi mới tới hàng `1`.
  - Truy cập `a[r][c]` tương đương ô thứ $r \times C + c$ trong mảng 1 chiều.
  - **Mẹo tối ưu Cache**: Duyệt theo hàng (`for r ... for c`) nhanh hơn rõ rệt so với duyệt theo cột (`for c ... for r`) trên ma trận lớn nhờ tính cục bộ không gian (Cache locality).

> [!danger] Bẫy khai báo mảng lớn trong `main()`
> Bộ nhớ Stack mặc định của hệ điều hành chỉ khoảng $1\text{ MB}$–$8\text{ MB}$. Khai báo `int a[1000000];` ($4\text{ MB}$) bên trong `main()` có thể gây **Stack Overflow (Segmentation Fault)** ngay khi chạy!
> **Quy tắc**: Mảng kích thước lớn ($> 10^5$ phần tử) trong C++ phải khai báo ở vùng **toàn cục (Global)**, hoặc cấp phát động (`std::vector` / `new`).

---

## 2. Tìm kiếm & Sắp xếp cơ bản

### 2.1. Tìm kiếm tuần tự vs Tìm kiếm nhị phân
- **Tìm kiếm tuần tự (Linear Search)**: Duyệt từ đầu đến cuối, $O(N)$, không yêu cầu dữ liệu có thứ tự.
- **Tìm kiếm nhị phân (Binary Search)**: Yêu cầu mảng **đã sắp xếp (hoặc đơn điệu)**, mỗi bước loại một nửa không gian tìm kiếm $\Rightarrow O(\log N)$.

```cpp
int binary_search(const vector<int> &a, int target) {
    int l = 0, r = (int)a.size() - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2; // Tránh tràn số khi l + r vượt 2^31 - 1
        if (a[mid] == target) return mid;
        if (a[mid] < target) l = mid + 1;
        else r = mid - 1;
    }
    return -1;
}
```

### 2.2. Ba thuật toán sắp xếp cơ bản ($O(N^2)$)
| Thuật toán | Ý tưởng cốt lõi | Tốt nhất | Trung bình / Xấu nhất | Ổn định (Stable)? |
| :--- | :--- | :--- | :--- | :--- |
| **Selection Sort** | Mỗi bước chọn phần tử nhỏ nhất đưa về đầu đoạn chưa sắp | $O(N^2)$ | $O(N^2)$ | Không (bản chuẩn) |
| **Bubble Sort** | So sánh cặp kề nhau và đổi chỗ để phần tử lớn nổi về cuối | $O(N)$ (có cờ) | $O(N^2)$ | Có |
| **Insertion Sort** | Chèn phần tử hiện tại vào đúng vị trí trong đoạn đã sắp bên trái | $O(N)$ | $O(N^2)$ | Có |

- Trong thực tế và bài thi: C++ dùng `std::sort(a.begin(), a.end())` ($O(N \log N)$), Python dùng `a.sort()` hoặc `sorted(a)` (Timsort $O(N \log N)$).

---

## 3. Hai kỹ thuật mảng kinh điển ở Nhập môn

### 3.1. Mảng cộng dồn (Prefix Sum) — Tính tổng đoạn trong $O(1)$
Cho mảng $a$ đánh số $1 \dots n$. Xây dựng mảng $P$ với $P[0] = 0$ và $P[i] = P[i - 1] + a[i]$ ($O(N)$).
Khi đó tổng đoạn $[L, R]$ được tính tức thì trong $O(1)$:
$$\sum_{i=L}^{R} a[i] = P[R] - P[L - 1]$$

### 3.2. Mảng đếm tần suất (Frequency Array)
- Nếu giá trị phần tử nhỏ không âm (ví dụ $0 \le a[i] \le 10^6$ hoặc ký tự ASCII $0 \dots 255$), dùng mảng `cnt[x]++` để đếm số lần xuất hiện trong $O(N)$ thay vì $O(N^2)$ lồng nhau.

---

## 4. Xâu ký tự (Strings)

### 4.1. C-string (`char[]`) vs `std::string` (C++) vs `str` (Python)
- **C-string (`char s[100]`)**: Kết thúc bằng ký tự rỗng `'\0'` (mã ASCII $0$). Muốn chứa xâu độ dài $k$ phải cấp ít nhất $k + 1$ ô. Luôn tiềm ẩn lỗi tràn bộ đệm (Buffer Overflow).
- **`std::string` (C++)**: Tự quản lý độ dài, `s.size()` mất $O(1)$, cho phép `+`, $\texttt{==}$, `<` trực tiếp.
- **Python `str`**: **Bất biến (Immutable)**! Không thể viết `s[0] = 'A'`. Nối chuỗi bằng `+` trong vòng lặp nhiều lần sẽ tạo bản sao mới liên tục tốn $O(N^2)$ $\Rightarrow$ nên gom vào `list` rồi dùng `"".join(parts)` để đạt $O(N)$.

### 4.2. Bảng mã ASCII cần thuộc lòng
- `'0'` $= 48 \rightarrow$ `'9'` $= 57$ (đổi ký tự số sang số: `int d = c - '0';`).
- `'A'` $= 65 \rightarrow$ `'Z'` $= 90$.
- `'a'` $= 97 \rightarrow$ `'z'` $= 122$ (`'a' - 'A' == 32`).
- Đổi chữ thường sang chữ hoa an toàn: dùng `toupper(c)` hoặc kiểm tra `if ('a' <= c && c <= 'z') c -= 32;`.

---

[[Chương 4 - Con trỏ, Cấp phát động, Struct và Thao tác Tệp|Chương tiếp theo: Chương 4 - Con trỏ, Cấp phát động, Struct & Thao tác Tệp →]]
