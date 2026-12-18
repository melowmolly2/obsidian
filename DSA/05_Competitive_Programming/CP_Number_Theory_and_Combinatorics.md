---
type: concept
module: "[[MOC_08_Competitive_Programming]]"
status: learning
tags:
  - dsa/cp
  - number-theory
  - combinatorics
  - matrix-exponentiation
---

# Số học, Tổ hợp & Nhân ma trận (CP Number Theory & Combinatorics)

Quay lại: [[MOC_08_Competitive_Programming]] | Tiếp theo: [[CP_Advanced_Tree_Algorithms]]

> [!abstract] Tóm tắt cốt lõi
> Số học và Tổ hợp xuất hiện gần như trong mọi contest Codeforces/ICPC. Nắm vững **Lũy thừa nhị phân**, **Nghịch đảo modulo**, **Sàng nguyên tố**, **Bao hàm–Loại trừ** và **Nhân ma trận** giúp giải quyết gọn mọi bài toán đếm và truy hồi có $N \le 10^{18}$.

## 1. Bảng công thức & Độ phức tạp nhanh

| Kỹ thuật | Bài toán điển hình | Độ phức tạp |
| :--- | :--- | :--- |
| **Binary Exponentiation** | Tính $a^b \bmod m$ | $O(\log b)$ |
| **Extended Euclid / Fermat** | Nghịch đảo modulo $a^{-1} \bmod m$ | $O(\log m)$ |
| **Linear Sieve (Sàng tuyến tính)** | Tìm thừa số nguyên tố nhỏ nhất `spf[i]` cho mọi $i \le N$ | $O(N)$ |
| **Miller–Rabin + Pollard's Rho** | Kiểm tra nguyên tố & phân tích thừa số cho $N \le 10^{18}$ | $O(N^{1/4})$ |
| **Precompute $nCr \bmod p$** | Trả lời nhiều truy vấn tổ hợp ($p$ nguyên tố) | $O(N)$ tiền xử lý, $O(1)$ truy vấn |
| **Matrix Exponentiation** | Tính số hạng thứ $N$ ($N \le 10^{18}$) của dãy truy hồi bậc $k$ | $O(k^3 \log N)$ |

## 2. Các định lý & Kỹ thuật bắt buộc nhớ

* **Định lý nhỏ Fermat:** Nếu $p$ nguyên tố và $\gcd(a, p) = 1$, thì $a^{p-1} \equiv 1 \pmod p \implies a^{-1} \equiv a^{p-2} \pmod p$.
* **Phi hàm Euler $\phi(n)$:** Số lượng số nguyên dương $\le n$ nguyên tố cùng nhau với $n$: $\phi(n) = n \prod_{p \mid n} \left(1 - \frac{1}{p}\right)$. Định lý Euler: $a^{\phi(m)} \equiv 1 \pmod m$ khi $\gcd(a, m) = 1$.
* **Định lý Thặng dư Trung Hoa (CRT):** Hệ $x \equiv a_i \pmod{m_i}$ với các $m_i$ đôi một nguyên tố cùng nhau có nghiệm duy nhất theo modulo $M = \prod m_i$.
* **Nguyên lý Bao hàm – Loại trừ (Inclusion–Exclusion):**
  $$\left|\bigcup_{i=1}^n A_i\right| = \sum_{k=1}^n (-1)^{k-1} \sum_{1 \le i_1 < \dots < i_k \le n} |A_{i_1} \cap \dots \cap A_{i_k}|$$
* **Số Catalan:** $C_n = \frac{1}{n+1}\binom{2n}{n}$ — đếm số dãy ngoặc đúng độ dài $2n$, số cây nhị phân $n$ nút, số đường đi không vượt đường chéo chính.

## 3. C++17 Template chuẩn thi đấu (ModInt, nCr, Linear Sieve, Matrix Pow)

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll = long long;
const ll MOD = 1e9 + 7;

ll modpow(ll a, ll e, ll m = MOD) {
    ll r = 1; a %= m;
    while (e > 0) {
        if (e & 1) r = (__int128)r * a % m;
        a = (__int128)a * a % m;
        e >>= 1;
    }
    return r;
}

// 1. Precompute nCr mod prime MOD in O(N)
struct Comb {
    vector<ll> fact, invf;
    Comb(int n) : fact(n + 1, 1), invf(n + 1, 1) {
        for (int i = 1; i <= n; ++i) fact[i] = fact[i - 1] * i % MOD;
        invf[n] = modpow(fact[n], MOD - 2);
        for (int i = n; i >= 1; --i) invf[i - 1] = invf[i] * i % MOD;
    }
    ll nCr(int n, int r) const {
        if (r < 0 || r > n) return 0;
        return fact[n] * invf[r] % MOD * invf[n - r] % MOD;
    }
};

// 2. Linear Sieve: O(N) - smallest prime factor (spf)
vector<int> linear_sieve(int n) {
    vector<int> spf(n + 1, 0), primes;
    for (int i = 2; i <= n; ++i) {
        if (!spf[i]) { spf[i] = i; primes.push_back(i); }
        for (int p : primes) {
            if (p > spf[i] || 1LL * i * p > n) break;
            spf[i * p] = p;
        }
    }
    return spf;
}

// 3. Matrix Exponentiation: O(k^3 log e)
struct Matrix {
    int n;
    vector<vector<ll>> a;
    Matrix(int n, bool ident = false) : n(n), a(n, vector<ll>(n, 0)) {
        if (ident) for (int i = 0; i < n; ++i) a[i][i] = 1;
    }
    Matrix operator*(const Matrix& o) const {
        Matrix res(n);
        for (int i = 0; i < n; ++i)
            for (int k = 0; k < n; ++k) if (a[i][k])
                for (int j = 0; j < n; ++j)
                    res.a[i][j] = (res.a[i][j] + a[i][k] * o.a[k][j]) % MOD;
        return res;
    }
};

Matrix matpow(Matrix base, ll e) {
    Matrix res(base.n, true);
    while (e > 0) {
        if (e & 1) res = res * base;
        base = base * base;
        e >>= 1;
    }
    return res;
}
```
