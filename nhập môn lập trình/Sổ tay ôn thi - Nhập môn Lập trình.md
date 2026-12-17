---
title: Sổ tay ôn thi - Nhập môn Lập trình
tags:
  - mon-hoc/nhap-mon-lap-trinh
  - on-thi
  - cheat-sheet
created: 2026-12-16
---

[[MOC - Nhập môn Lập trình|← Quay lại MOC - Nhập môn Lập trình]]

# Sổ tay ôn thi - Nhập môn Lập trình

> [!tip] Dùng tờ này khi ôn thi cuối kỳ & thực hành trên máy
> Tổng hợp giới hạn kiểu số, đối chiếu C++ vs Python, bộ mẫu hàm Số học chuẩn không bug và Top 10 lỗi sai mất điểm oan của sinh viên năm nhất.

---

## 1. Bảng tra nhanh C++ vs Python

| Tác vụ | C++ | Python |
| :--- | :--- | :--- |
| Chia lấy phần nguyên | `a / b` (với `int`) | `a // b` (làm tròn xuống) |
| Lũy thừa $a^b$ | `pow(a, b)` (trả `double`, dễ sai số!) | `a ** b` (hoặc `pow(a, b, mod)`) |
| Đảo chuỗi / mảng | `reverse(s.begin(), s.end())` | `s[::-1]` |
| Độ dài chuỗi / mảng | `s.size()` ($O(1)$) / `strlen(c)` ($O(N)$) | `len(s)` ($O(1)$) |
| Mảng động | `vector<int> a(n, 0);` | `a = [0] * n` |
| Ma trận $R \times C$ | `vector<vector<int>> m(R, vector<int>(C, 0));` | `m = [[0] * C for _ in range(R)]` |
| Sắp xếp giảm dần | `sort(a.begin(), a.end(), greater<int>());` | `a.sort(reverse=True)` |
| Số vô cực an toàn | `const int INF = 1e9;` / `1e18` (`LLONG_MAX`) | `float('inf')` |

> [!danger] Bẫy ma trận Python `[[0] * C] * R`
> Viết `m = [[0] * 3] * 3` tạo ra **3 tham chiếu trỏ chung một hàng**! Sửa `m[0][0] = 1` sẽ làm cả `m[1][0]` và `m[2][0]` biến thành `1`. Bắt buộc dùng list comprehension: `[[0] * C for _ in range(R)]`.

---

## 2. Bộ mẫu thuật toán Số học hay ra thi

### 2.1. Kiểm tra số nguyên tố $O(\sqrt{N})$
```cpp
bool isPrime(long long n) {
    if (n < 2) return false;
    for (long long i = 2; i * i <= n; ++i) { // Tránh i <= sqrt(n) để không tính lại căn & tránh sai số
        if (n % i == 0) return false;
    }
    return true;
}
```

### 2.2. Sàng Eratosthenes $O(N \log \log N)$
```cpp
vector<bool> sieve(int n) {
    vector<bool> prime(n + 1, true);
    if (n >= 0) prime[0] = false;
    if (n >= 1) prime[1] = false;
    for (int i = 2; 1LL * i * i <= n; ++i) {
        if (prime[i]) {
            for (int j = i * i; j <= n; j += i)
                prime[j] = false;
        }
    }
    return prime;
}
```

### 2.3. GCD, LCM (tránh tràn số) & Lũy thừa nhị phân
```cpp
long long gcd(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

long long lcm(long long a, long long b) {
    if (a == 0 || b == 0) return 0;
    return (a / gcd(a, b)) * b; // Chia TRƯỚC rồi mới nhân để tránh tràn số!
}

long long binPow(long long a, long long b, long long mod) {
    long long res = 1;
    a %= mod;
    while (b > 0) {
        if (b & 1) res = (res * a) % mod;
        a = (a * a) % mod;
        b >>= 1;
    }
    return res;
}
```

---

## 3. Top 10 lỗi sai kinh điển khi làm bài thi

1. **Dùng $\texttt{=}$ thay cho $\texttt{==}$** trong điều kiện `if (x = 5)` $\rightarrow$ luôn đúng (trừ `x = 0`) và làm biến đổi `x`.
2. **Dư dấu `;` sau `for` hoặc `if`**: `for (int i = 0; i < n; ++i); { ... }` $\rightarrow$ khối `{ ... }` chỉ chạy đúng $1$ lần sau khi vòng lặp kết thúc!
3. **Không khởi tạo giá trị ban đầu** cho biến tích lũy `sum = 0`, `prod = 1`, `maxVal = a[0]` $\rightarrow$ chứa giá trị rác trong Stack.
4. **Tràn số `int` trung gian**: `long long res = a * b;` khi `a, b` đều là `int` ($10^5 \times 10^5 = 10^{10} > 2.14 \times 10^9$).
5. **Quên điều kiện $n < 2$** khi kiểm tra số nguyên tố (cho kết quả `1` là số nguyên tố $\rightarrow$ sai).
6. **Gọi `pow(10, 9)` trong C++** để tạo số nguyên $10^9$: trả về `double`, đôi khi cho `999999999` do làm tròn khi ép về `int`.
7. **Truy cập `a[i + 1]` hoặc `a[i - 1]`** mà không kiểm tra biên `i < n - 1` / `i > 0` $\rightarrow$ Out of Bounds.
8. **Trôi `getline`** sau `cin >> n;` do còn sót ký tự `'\n'` trong buffer.
9. **Đặt `maxVal = 0`** khi tìm giá trị lớn nhất của mảng chứa **toàn số âm** $\rightarrow$ luôn in ra `0`! Phải khởi tạo `maxVal = a[0]`.
10. **So sánh hai số thực bằng $\texttt{==}$** thay vì kiểm tra `fabs(a - b) < 1e-9`.

---

[[Bài tập tiêu biểu - Nhập môn Lập trình|Chuyển sang: Bộ 10 bài tập tiêu biểu & Trace code →]]
