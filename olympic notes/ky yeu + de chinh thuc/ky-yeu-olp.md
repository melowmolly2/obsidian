---
tags: [olp, ky-yeu, olympiad, past-papers, algebra, analysis, index]
folder: "ky yeu + de chinh thuc"
---

# Kỷ Yếu Olympic Toán Sinh Viên Toàn Quốc (2009-2023)

> **Nguồn**: `obsidian/olpnotes/ky yeu chinh thuc/pdf_sources/` (12 file PDF)  
> **Năm**: 2009, 2010, 2012-2023 (thiếu 2011, 2020, 2021)  
> **Nội dung**: Đề thi chính thức + Đề đề xuất + Lời giải chi tiết  
> **Môn**: Đại số & Giải tích  
> **Độ khó**: Olympic Sinh viên Toàn quốc - Chuẩn đề thi thực tế

---

## 📋 Tổng Quan 12 Kỷ Yếu

| Năm | Lần | Địa điểm | File PDF | Kích thước | Trạng thái |
|-----|-----|----------|----------|------------|------------|
| 2023 | 29 | ? | `OTSV2023_Ky_yeu.pdf` | 1.4 MB | ✅ Parsed |
| 2022 | 28 | Online | `OTSV2022_Ky_yeu.pdf` | 3.1 MB | ✅ Parsed |
| 2019 | 27 | Nha Trang | `OTSV2019_Ky_yeu.pdf` | 10.9 MB | ✅ Parsed |
| 2018 | 26 | Quảng Bình | `OTSV2018_Ky_yeu.pdf` | 11.4 MB | ✅ Parsed |
| 2017 | 25 | Phú Yên | `OTSV2017_Ky_Yeu.pdf` | 6.8 MB | ✅ Parsed |
| 2016 | 24 | Quy Nhơn | `OTSV2016_Ky_yeu.pdf` | 3.0 MB | ✅ Parsed |
| 2015 | 23 | Huế | `OTSV2015_Ky_yeu.pdf` | 1.8 MB | ✅ Parsed |
| 2014 | 22 | Quảng Ngãi | `OTSV2014_Ky_yeu.pdf` | 3.0 MB | ✅ Parsed |
| 2013 | 21 | Đà Nẵng | `OTSV2013_Ky_yeu.pdf` | 15.9 MB | ✅ Parsed |
| 2012 | 20 | Nam Định | `OTSV2012_Ky_yeu.pdf` | 19.7 MB | ✅ Parsed |
| 2010 | 18 | Huế | `OTSV2010_Ky_yeu.pdf` | 4.8 MB | ✅ Parsed |
| 2009 | 17 | Đà Nẵng | `OTSV2009_Ky_yeu.PDF` | 0.2 MB | ✅ Parsed |

> **Lưu ý**: Thiếu niên 2011, 2020, 2021 (có thể do COVID hoặc không tổ chức)

---

## 🔑 Cấu Trúc Mỗi Kỷ Yếu

```
Mỗi file thường có 3 phần chính:
├── I. ĐỀ THI CHÍNH THỨC
│   ├── Đại số (Bảng A & B)
│   └── Giải tích (Bảng A & B)
├── II. ĐỀ ĐỀ XUẤT (Từ các trường)
│   ├── Đại số: Ma trận, Định thức, Hệ PT, Không gian vectơ, GT/VT riêng, Đa thức, Tổ hợp
│   └── Giải tích: Dãy số, Chuỗi số, Hàm số, Vi phân, Tích phân, Lý thuyết chuỗi/PT hàm
└── III. ĐÁP ÁN / LỜI GIẢI CHI TIẾT
```

---

## 📐 Cheatsheet Chủ Đề Xuất Hiện Thường Xuyên (Từ 12 Niên Khóa)

### 🔢 ĐẠI SỐ (Algebra)

#### 1. Ma Trận & Định Thức
```
- Tính Aⁿ (diagonalization, Jordan, Cayley-Hamilton, nilpotent, block)
- det(A) với cấu trúc đặc biệt: Vandermonde, Circulant, Cauchy, Hessenberg, tridiagonal
- Rank inequalities: Sylvester, Frobenius, r(A+B), r(AB), r(A²), r(Aᵏ)
- Eigenvalues: đối xứng, orthogonal, positive definite, trace/det relations
- Block matrix operations, Schur complement
- Matrix equations: X²=A, AX=XB, AX+XB=C
```

#### 2. Không Gian Vectơ & Ánh Xạ Tuyến Tính
```
- Basis, dimension, subspace intersection/sum
- Linear maps: kernel, image, rank-nullity
- Dual space, transpose map
- Invariant subspaces, minimal polynomial, Jordan form
- Spectral theorem (real symmetric/complex Hermitian)
- Quadratic forms, Sylvester's law of inertia
```

#### 3. Đa Thức (Polynomials)
```
- Roots: Vieta, Newton sums, symmetric polynomials
- Factorization over R, C
- Derivative relations: P, P', P'' roots interlacing
- Interpolation (Lagrange), remainder theorem
- Orthogonal polynomials (Chebyshev, Legendre)
- Polynomial functional equations
```

#### 4. Hệ Phương Trình Tuyến Tính
```
- Cramer's rule, Vandermonde systems
- Parameter-dependent systems
- Consistency conditions (Rouché-Capelli)
```

#### 5. Tổ Hợp & Số Học (Combinatorics/Number Theory)
```
- Binomial coefficients, identities
- Permutations, determinants as signed sums
- Recurrence relations
- Modular arithmetic in matrix context
```

### 📐 GIẢI TÍCH (Analysis)

#### 1. Dãy Số & Chuỗi Số
```
- Limits: Stolz-Cesàro, sandwich, standard limits
- Series convergence: Cauchy, D'Alembert, Raabe, Dirichlet, Abel, Integral test
- Power series: radius of convergence, term-by-term diff/int
- Taylor/Maclaurin series, high-order derivatives at 0
- Uniform convergence: Weierstrass M-test, Dini, Abel, Dirichlet
```

#### 2. Hàm Số & Tính Liên Tục
```
- Functional equations: Cauchy, Jensen, d'Alembert, Pexider
- Fixed points, iterations, contractions
- IVT, EVT applications
- Monotonicity, convexity (Jensen, Karamata)
- Uniform continuity, Lipschitz
```

#### 3. Vi Phân (Differentiation)
```
- MVT toolkit: Rolle, Lagrange, Cauchy, Taylor (Peano/Lagrange/Integral remainder)
- L'Hospital (0/0, ∞/∞, 0·∞, ∞-∞, 1^∞, 0^0, ∞^0)
- Landau inequality: M₁² ≤ 2M₀M₂
- Differential inequalities: f''+pf'+qf ≥ 0 → integrating factor chains
- Convex functions: f'', subgradients, tangent line method
```

#### 4. Tích Phân (Integration)
```
- FTC, Leibniz rule, improper integrals
- MVT for integrals, Cauchy-Schwarz, Hölder, Jensen
- Symmetry: ∫₀^π x f(sin x) = π/2 ∫₀^π f(sin x)
- Limit under integral: ∫₀¹ n xⁿ f(x) → f(1), ∫₀¹ n² xⁿ f(x) → -f'(1)
- Integral inequalities: Grüss, Chebyshev, Steffensen, Wirtinger
- Parameter integrals, differentiation under integral sign
```

#### 5. Phương Trình Hàm (Functional Equations)
```
- f(x+y) = f(x)+f(y), f(x+y)=f(x)f(y), f(x+y)+f(x-y)=2f(x)f(y)
- f(f(x)) = g(x) (iterations)
- f continuous/differentiable → find form
- f: R→R, f: [a,b]→[a,b] (fixed points)
```

---

## 🎯 Bài Toán Điển Hình Theo Năm (Sampling)

### OLP 2023 (Lần 29)
- **Đại số A.1**: Linear map f = d²/dx² on ℝ[X]₂₀₂₃, g = f⁸⁷⁰. Tìm dim Im(g), Ker(g), basis.
- **Đại số A.2**: Leontief input-output model (E, W factories). (I-A)x = d.
- **Giải tích A.3**: f continuous, ∫₀¹ f = 0, ∫₀¹ x²f = 1. CMR ∃(a,b)⊂(0,1): |f(x)|>4.

### OLP 2022 (Lần 28)
- **Đại số**: A nilpotent → det(I+A)=1. Rank inequalities with idempotents.
- **Giải tích**: f∈C², f(x)→0, f'' bounded → f'(x)→0. Counterexample if only f' bounded.

### OLP 2019 (Lần 27)
- **Đại số 2.9**: det(I+A²)≥0 ∀A∈Mₙ(R). AB=0 → det(I+A²ᵖ+B²q)≥0.
- **Đại số 2.10**: 2A⁻¹=A → det(A²⁰¹⁹-A).

### OLP 2018 (Lần 26)
- **Đại số 2.2**: Block matrix A = [B, -Bv; -uB, uBv]. det A=0. If det B=0 → λ²|det(A-λI).
- **Đại số 2.3**: det(sin xᵢ, sin 2xᵢ, ..., sin nxᵢ) (trigonometric Vandermonde).

### OLP 2017 (Lần 25)
- **Giải tích A.3**: f continuous, ∫₀¹ f=0, ∫₀¹ x²f=1. CMR ∃(a,b): |f|>4.
- **Đại số A.4**: Trace(AB)=Trace(BA). Compute trace(A²⁰¹⁴) for specific 3×3 A.

### OLP 2016 (Lần 24)
- **Đại số**: Grid combinatorics (16×16 points, squares area 4, 25).
- **Giải tích**: Dₙ = {strings of a,b,c,d without "ab"}, |Dₙ| = Uₙ. Find U₂₀₁₂.

### OLP 2015 (Lần 23)
- **Đại số 1.3**: Trace(AB)=Trace(BA). Trace(A²⁰¹⁴) for A = [[0,1,3a],[0,6a,0],[-a,0,3a]].
- **Giải tích**: f'(x) ≤ f(x), f(0)=1 → f(x+1)-f(x) ≤ eˣ.

### OLP 2014 (Lần 22)
- **Đại số**: Block matrices, rank, nilpotent, idempotent patterns.
- **Giải tích**: Standard OLP analysis problems.

### OLP 2013 (Lần 21)
- **Đại số 75**: (n-1)[P']² ≥ nPP'' (polynomial inequality, all real roots).
- **Đại số 76**: P degree n, n distinct non-zero real roots → x²P''+3xP'+P has real distinct roots.
- **Đại số 77**: 1+P(x) = ½[P(x-1)+P(x+1)] (functional equation for polynomials).

### OLP 2012 (Lần 20)
- **Giải tích**: x³+2x+m=0 has unique root. f(f(x))=3x-1 type functional eq.
- **Giải tích**: f∈C²[0,2], f(0)-(a+1)f(1)+af(2)=0, f'(2)=0 → ∫₀² [f'']² ≥ 2³(a²-a+4)/?.
- **Tổ hợp**: Strings without "ab" → U₂₀₁₂.

### OLP 2010 (Lần 18)
- **Đại số**: AB-BA trace = 0 → AB-BA ≠ Iₙ.
- **Hệ PT**: Vandermonde system solution via determinants.
- **Nilpotent**: A²=0 → I±A invertible, (I+A)⁻¹=I-A.

---

## 🔗 Cross-Links Vault

### Liên Kết Nội Bộ (Trong Vault Này)
- [[../tong hop bai giang/README]] — Index tổng hợp bài giảng OLP
- [[../tong hop bai giang/bai giang ve ham so]] — MVT, Taylor, L'Hospital (cốt lõi Giải tích)
- [[tong hop bai giang/bai giang dai so KTQD]] — KTQD OLP 2011-2012 (cốt lõi Đại số)
- [[../tong hop bai giang/luy thua ma tran]] — 7 methods Aⁿ
- [[../tong hop bai giang/rank cua ma tran]] — Rank inequalities (Sylvester, Frobenius)
- [[../tong hop bai giang/BT khong gian vector]] — Jordan, spectral, min poly
- [[../tong hop bai giang/Ung Dung Caley - Hamilton]] — Cayley-Hamilton cấp 2
- [[../tong hop bai giang/Tai Lieu Giai Tich]] — Tổng hợp liên tục, đạo hàm, tích phân
- [[../tong hop bai giang/Ly Thuyet Chuoi]] — Series, Taylor, high-order derivatives
- [[../tong hop bai giang/Giai Tich Van Phu Quoc Tap 2]] — 78 bài Olympic nâng cao

### Tags Tìm Kiếm
`#olp/ky-yeu` `#olp/past-papers` `#olp/algebra` `#olp/analysis` `#olp/olympiad-2009` thru `#olp/olympiad-2023` `#study/cheatsheet`

---

## 📝 Lộ Trình Ôn Tập Từ Kỷ Yếu (Recommended)

### Phase 1: Làm Đề Chính Thức Theo Năm (2 tuần)
```
Week 1: 2023, 2022, 2019, 2018 (4 năm gần nhất - format hiện đại)
Week 2: 2017, 2016, 2015, 2014, 2013, 2012, 2010, 2009 (còn lại)
```
- Làm **chính thức** trước, tính giờ 180 phút
- Sau đó đối chiếu lời giải trong kỷ yếu

### Phase 2: Phân Loại & Drill Theo Chủ Đề (2 tuần)
```
Dùng cheatsheet trên để phân loại bài đã làm:
- Ma trận Aⁿ / Jordan / Cayley-Hamilton → drill [[luy thua ma tran]]
- Rank inequalities → drill [[rank cua ma tran]]
- Nilpotent / idempotent / involutory → drill [[BT khong gian vector]]
- Differential inequalities / Landau → drill [[bai giang ve ham so]]
- Limit under integral / MVT integrals → drill [[Tai Lieu Giai Tich]]
- Functional equations → drill [[Giai Tich Van Phu Quoc Tap 2]]
- Polynomial root inequalities → drill [[bai giang dai so KTQD]]
```

### Phase 3: Đề Xuất (Proposed Problems) - Chọn Lọc (1 tuần)
- Mỗi kỷ yếu có 50-100 bài đề xuất
- Chỉ làm bài **hard/tricky** (được đánh dấu * hoặc từ trường top: ĐH KHTN, ĐH Bách Khoa, Viện Toán, Học viện KTQS, ĐHSP)
- Bỏ qua bài routine

---

## 📂 File Structure
```
obsidian/olpnotes/ky yeu chinh thuc/
├── ky-yeu-olp.md                    ← THIS FILE (index)
├── pdf_sources/                     ← 12 file PDF gốc
│   ├── OTSV2009_Ky_yeu.PDF
│   ├── OTSV2010_Ky_yeu.pdf
│   ├── OTSV2012_Ky_yeu.pdf
│   ├── OTSV2013_Ky_yeu.pdf
│   ├── OTSV2014_Ky_yeu.pdf
│   ├── OTSV2015_Ky_yeu.pdf
│   ├── OTSV2016_Ky_yeu.pdf
│   ├── OTSV2017_Ky_Yeu.pdf
│   ├── OTSV2018_Ky_yeu.pdf
│   ├── OTSV2019_Ky_yeu.pdf
│   ├── OTSV2022_Ky_yeu.pdf
│   └── OTSV2023_Ky_yeu.pdf
└── (có thể tạo thêm file chi tiết cho từng năm nếu cần)
```

---

## ⚡ Quick Reference - Must-Know Patterns from 14 Years

| Pattern | Years Seen | Technique |
|---------|------------|-----------|
| `f(f(x)) = g(x)` iteration | 2010, 2012, 2023 | Linear map powers, eigenvalues |
| `det(I + A²) ≥ 0` | 2019, 2015 | Eigenvalues ±i or real, pairs |
| `AB = 0 → rank inequality` | 2019, 2016, 2014 | Sylvester: r(A)+r(B) ≤ n |
| `∫f = 0, ∫x²f = 1 → |f| > 4` | 2023, 2017 | Cauchy-Schwarz / MVT integral |
| `Trace(AB) = Trace(BA)` | 2017, 2015, 2010 | Cyclic property, compute high power trace |
| `A² = 0 or A² = I or A² = A` | Almost every year | Nilpotent/involutory/idempotent classification |
| `f' ≤ f → f(x+1)-f(x) ≤ eˣ` | 2015, 2010 | Grönwall / integrating factor |
| `xⁿ+2x+m=0 unique root` | 2012, 2010 | Monotonicity + IVT |
| `Uₙ = strings without "ab"` | 2016, 2012 | Recurrence / automaton / linear algebra |
| `f'' bounded, f→0 → f'→0` | 2022, 2019 | Taylor / MVT / counterexample construction |

---

*Created: 2026-11-20 | 12 PDF sources parsed | Index for OLP past papers 2009-2023*