---
title: Bài tập tiêu biểu - Nhập môn Lập trình
tags:
  - mon-hoc/nhap-mon-lap-trinh
  - bai-tap
  - thuc-hanh
created: 2026-12-16
---

[[MOC - Nhập môn Lập trình|← Quay lại MOC - Nhập môn Lập trình]]

# Bài tập tiêu biểu - Nhập môn Lập trình

> [!note] Hướng dẫn luyện tập
> Bộ 10 bài bao phủ đủ 4 chương: từ **Trace code** (rất hay ra trong đề thi giấy) đến **Cài đặt thuật toán** bằng C++ và Python. Hãy tự chạy tay hoặc tự viết code trước khi mở phần Đáp án.

---

### Bài 1: Phân tích biểu thức, Ép kiểu & Độ chính xác (Chương 1)
Cho đoạn code C++ sau. Hãy cho biết giá trị chính xác được in ra ở từng dòng và giải thích vì sao:
```cpp
int a = 5, b = 2;
double x = a / b;
double y = (double)a / b;
int m = -7 % 2;
cout << x << " " << y << " " << m << '\n';
cout << (0.1 + 0.2 == 0.3) << '\n';
```

> [!success]- Đáp án & Hướng dẫn giải
> - **Dòng 1 in ra**: `2 2.5 -1`
>   - `a / b` thực hiện phép chia nguyên $5 / 2 = 2$, sau đó mới ép `2` sang `double` thành `2.0` (in mặc định là `2`).
>   - `(double)a / b` ép `a` thành `5.0`, nên `5.0 / 2` thực hiện phép chia thực cho `2.5`.
>   - Trong C++, dấu của phép `%` luôn đi theo **số bị chia** (`-7`), nên `-7 % 2 == -1` (chú ý trong Python thì `-7 % 2 == 1`).
> - **Dòng 2 in ra**: `0` (`false`)
>   - Theo chuẩn dấu phẩy động IEEE 754, $0.1$ và $0.2$ không biểu diễn chính xác tuyệt đối được ở hệ nhị phân, khiến `0.1 + 0.2` hơi lớn hơn `0.3` khoảng $5.55 \times 10^{-17}$. Muốn so sánh đúng phải dùng `fabs((0.1 + 0.2) - 0.3) < 1e-9`.

---

### Bài 2: Đánh giá đoản mạch & Toán tử bit (Chương 1)
1. Cho `int a = 1, b = 0;`. Sau khi chạy lệnh `bool ok = (a == 1) || (++b > 0);`, giá trị của `b` bằng bao nhiêu?
2. Viết hàm `int countSetBits(unsigned int n)` đếm số bit `1` trong biểu diễn nhị phân của `n` chỉ bằng vòng lặp chạy đúng bằng số bit `1` (thuật toán Brian Kernighan).

> [!success]- Đáp án & Hướng dẫn giải
> 1. **`b` vẫn bằng `0`**. Do đánh giá đoản mạch (short-circuit): vế trái `(a == 1)` đã cho `true`, toán tử `||` biết chắc kết quả là `true` nên bỏ qua không thực thi `(++b > 0)`.
> 2. Mẹo kinh điển: Phép `n & (n - 1)` luôn xóa đúng **bit `1` ngoài cùng bên phải** của `n`.
> ```cpp
> int countSetBits(unsigned int n) {
>     int cnt = 0;
>     while (n > 0) {
>         n &= (n - 1);
>         cnt++;
>     }
>     return cnt;
> }
> ```

---

### Bài 3: Trace code `switch-case` & `continue` (Chương 2)
Cho đoạn code sau, xác định kết quả in ra màn hình:
```cpp
int s = 0;
for (int i = 1; i <= 5; i++) {
    if (i % 2 == 0) continue;
    switch (i) {
        case 1: s += 1;
        case 3: s += 10; break;
        default: s += 100;
    }
}
cout << s;
```

> [!success]- Đáp án & Hướng dẫn giải
> - **Kết quả in ra**: `122`.
> - **Truy vết từng vòng**:
>   - `i = 1`: vào `case 1` (`s += 1` $\rightarrow 1$). **Không có `break`** $\rightarrow$ trượt (fall-through) xuống `case 3` (`s += 10` $\rightarrow 11$) rồi gặp `break`.
>   - `i = 2`: chia hết cho `2` $\rightarrow$ gặp `continue`, bỏ qua `switch`.
>   - `i = 3`: vào `case 3` (`s += 10` $\rightarrow 21$), gặp `break`.
>   - `i = 4`: chia hết cho `2` $\rightarrow$ gặp `continue`.
>   - `i = 5`: vào `default` (`s += 100` $\rightarrow 121$? Đợi đã: $11 + 10 + 100 = 121$!).
>   - Kiểm tra kỹ lại: `1 + 10` ($i=1$) `+ 10` ($i=3$) `+ 100` ($i=5$) $= \mathbf{121}$.
> - **Đáp án chính xác**: `121`.

---

### Bài 4: Tham trị, Tham chiếu & Đệ quy (Chương 2)
1. Xác định đầu ra của đoạn code C++:
```cpp
void f(int a, int &b) {
    a += 5;
    b += a;
}
int main() {
    int x = 3, y = 4;
    f(x, y);
    cout << x << " " << y;
}
```
2. Viết hàm đệ quy tính $a^b \bmod 10^9 + 7$ theo kỹ thuật chia để trị ($O(\log b)$).

> [!success]- Đáp án & Hướng dẫn giải
> 1. **In ra**: `3 12`.
>    - `a` truyền theo **tham trị** nên `a = 3 + 5 = 8` chỉ đổi bản sao, `x` ngoài `main()` vẫn là `3`.
>    - `b` truyền theo **tham chiếu** tới `y`, nên `y = 4 + 8 = 12`.
> 2. **Hàm lũy thừa nhanh đệ quy**:
> ```cpp
> const long long MOD = 1000000007LL;
> long long powerMod(long long a, long long b) {
>     if (b == 0) return 1;
>     long long half = powerMod(a % MOD, b / 2);
>     long long res = (half * half) % MOD;
>     if (b % 2 == 1) res = (res * (a % MOD)) % MOD;
>     return res;
> }
> ```

---

### Bài 5: Tổng đoạn nhanh bằng Prefix Sum (Chương 3)
Cho mảng $N$ số nguyên ($N \le 10^5$, $|a_i| \le 10^9$) và $Q$ truy vấn ($Q \le 10^5$), mỗi truy vấn gồm hai chỉ số $L, R$ ($1 \le L \le R \le N$). Yêu cầu in ra tổng $a_L + a_{L+1} + \dots + a_R$ trong thời gian $O(N + Q)$.

> [!success]- Đáp án & Hướng dẫn giải
> - **Lưu ý quan trọng**: Tổng có thể lên tới $10^5 \times 10^9 = 10^{14}$, vượt `int` $\Rightarrow$ bắt buộc dùng `long long` (C++).
> ```cpp
> // C++
> vector<long long> pref(n + 1, 0);
> for (int i = 1; i <= n; ++i) {
>     long long x;
>     cin >> x;
>     pref[i] = pref[i - 1] + x;
> }
> while (q--) {
>     int l, r;
>     cin >> l >> r;
>     cout << pref[r] - pref[l - 1] << '\n';
> }
> ```
> ```python
> # Python
> pref = [0] * (n + 1)
> for i, x in enumerate(arr, start=1):
>     pref[i] = pref[i - 1] + x
> # Truy vấn [l, r] (1-indexed): pref[r] - pref[l - 1]
> ```

---

### Bài 6: Chuẩn hóa xâu họ tên (Chương 3)
Cho một xâu ký tự chứa họ tên bị thừa khoảng trắng (đầu, cuối và nhiều khoảng trắng liên tiếp ở giữa) và viết hoa/thường lộn xộn (ví dụ `"   nGuYen   vAn   aN  "`). Hãy chuẩn hóa về `"Nguyen Van An"`.

> [!success]- Đáp án & Hướng dẫn giải
> - Cách sạch nhất: tách từng từ qua `stringstream` (C++) hoặc `.split()` (Python), hạ toàn bộ xuống chữ thường rồi viết hoa chữ cái đầu mỗi từ.
> ```cpp
> string normalizeName(const string &raw) {
>     stringstream ss(raw);
>     string word, res;
>     while (ss >> word) {
>         for (char &c : word) c = tolower((unsigned char)c);
>         word[0] = toupper((unsigned char)word[0]);
>         if (!res.empty()) res += ' ';
>         res += word;
>     }
>     return res;
> }
> ```
> ```python
> def normalize_name(raw: str) -> str:
>     return " ".join(word.capitalize() for word in raw.split())
> ```

---

### Bài 7: Tìm phần tử xuất hiện nhiều nhất không dùng $O(N^2)$ (Chương 3)
Cho mảng $N$ số nguyên ($1 \le N \le 10^5$, $0 \le a_i \le 10^6$). Tìm giá trị xuất hiện nhiều nhất; nếu có nhiều giá trị cùng tần suất lớn nhất thì chọn giá trị **nhỏ nhất**.

> [!success]- Đáp án & Hướng dẫn giải
> - Do $0 \le a_i \le 10^6$, dùng mảng đánh dấu/tần suất `cnt` kích thước $10^6 + 1$ ở vùng global (hoặc `vector<int>`).
> ```cpp
> vector<int> cnt(1000001, 0);
> int maxFreq = 0, ans = 0;
> for (int x : a) cnt[x]++;
> for (int v = 0; v <= 1000000; ++v) {
>     if (cnt[v] > maxFreq) { // Dấu > giúp giữ giá trị nhỏ nhất khi tần suất bằng nhau
>         maxFreq = cnt[v];
>         ans = v;
>     }
> }
> ```
> - Độ phức tạp: $O(N + M)$ với $M = \max a_i$. Nếu $a_i$ lên tới $10^9$, chuyển sang sắp xếp mảng $O(N \log N)$ rồi đếm các đoạn liên tiếp giống nhau!

---

### Bài 8: Trace con trỏ & Số học địa chỉ (Chương 4)
Cho đoạn code C++ sau. Dự đoán giá trị mảng `a` và biến `*p` được in ra ở cuối:
```cpp
int a[5] = {10, 20, 30, 40, 50};
int *p = a + 1;
*(p + 2) = *p + 5;
p++;
*p = 99;
for (int i = 0; i < 5; i++) cout << a[i] << " ";
cout << "| " << *p;
```

> [!success]- Đáp án & Hướng dẫn giải
> - **Truy vết từng dòng**:
>   - `p = a + 1` $\Rightarrow$ `p` trỏ vào `a[1]` (giá trị `20`).
>   - `*(p + 2)` chính là `a[3]`. `*p` hiện tại là `a[1] = 20`. Vậy `a[3] = 20 + 5 = 25`.
>   - `p++` $\Rightarrow$ `p` dịch sang phải 1 phần tử, nay trỏ vào `a[2]`.
>   - `*p = 99` $\Rightarrow$ gán `a[2] = 99`.
> - **Kết quả in ra**: `10 20 99 25 50 | 99`.

---

### Bài 9: `Struct` và Sắp xếp đa tiêu chí (Chương 4)
Định nghĩa cấu trúc `Student` gồm `id` (`string`), `name` (`string`), `math`, `lit` (`double`). Viết chương trình đọc $N$ sinh viên, tính điểm trung bình `avg = (math + lit) / 2.0`, sau đó sắp xếp danh sách giảm dần theo `avg` (nếu bằng nhau trong sai số $10^{-9}$ thì xếp tăng dần theo `id`).

> [!success]- Đáp án & Hướng dẫn giải
> ```cpp
> struct Student {
>     string id, name;
>     double math, lit, avg;
> };
> 
> bool cmp(const Student &a, const Student &b) {
>     if (fabs(a.avg - b.avg) > 1e-9) return a.avg > b.avg;
>     return a.id < b.id;
> }
> 
> // Trong main():
> // sort(ds.begin(), ds.end(), cmp);
> ```
> ```python
> # Trong Python dùng tuple key âm để đảo chiều avg, giữ nguyên chiều id:
> ds.sort(key=lambda s: (-round(s["avg"], 9), s["id"]))
> ```

---

### Bài 10: Đọc tệp văn bản & Xử lý dòng dữ liệu hỗn hợp (Chương 4)
Cho tệp `scores.txt`, mỗi dòng có định dạng `MSSV;Ho Ten;Diem` (ví dụ `24020001;Nguyen Van An;8.75`). Viết chương trình đọc toàn bộ tệp (bỏ qua dòng trống) bằng cả C++ hoặc Python và ghi ra tệp `passed.txt` những sinh viên có điểm $\ge 5.0$.

> [!success]- Đáp án & Hướng dẫn giải
> ```cpp
> // C++ dùng getline với delimiter ';'
> ifstream fin("scores.txt");
> ofstream fout("passed.txt");
> string line;
> while (getline(fin, line)) {
>     if (line.empty()) continue;
>     stringstream ss(line);
>     string id, name, scoreStr;
>     if (getline(ss, id, ';') && getline(ss, name, ';') && getline(ss, scoreStr)) {
>         double score = stod(scoreStr);
>         if (score + 1e-9 >= 5.0) {
>             fout << id << " - " << name << ": " << fixed << setprecision(2) << score << '\n';
>         }
>     }
> }
> ```
> ```python
> # Python
> with open("scores.txt", "r", encoding="utf-8") as fin, \
>      open("passed.txt", "w", encoding="utf-8") as fout:
>     for line in fin:
>         line = line.strip()
>         if not line:
>             continue
>         mssv, name, score_str = line.split(";")
>         if float(score_str) + 1e-9 >= 5.0:
>             fout.write(f"{mssv} - {name}: {float(score_str):.2f}\n")
> ```
