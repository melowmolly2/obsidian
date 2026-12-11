---
tags: [olp, analysis, functions, mean-value-theorems, taylor, lhospital, integrals]
source: "bai giang ve ham so.pdf"
folder: "tong hop bai giang"
---

# Bài Giảng Về Hàm Số - Lý Thuyết & Bài Tập OLP

> **Nguồn**: `olympic notes/tong hop bai giang/bai giang ve ham so.pdf`  
> **Chủ đề**: Các định lý giá trị trung bình, khai triển Taylor, quy tắc L'Hospital, mối liên hệ nguyên hàm - tích phân, bài tập Olympic

---

## 📋 Tổng Quan

Tài liệu bao gồm **3 chương lý thuyết** và **2 chương bài tập** (tổng 24 bài tập) tập trung vào:
1. **Các định lý giá trị trung bình** (Fermat, Rolle, Lagrange, Cauchy, Darboux) - 14 bài
2. **Khai triển Taylor & L'Hospital** - 10 bài  
3. **Đạo hàm & Tích phân** (nguyên hàm, định lý cơ bản, bài toán tồn tại) - 4 bài

Độ khó: **OLP/ĐHSP** - phù hợp ôn thi Olympic Toán học, ĐHSP HCM.

---

## 🔑 Kỹ Thuật Cốt Lõi (Must-Master)

### 1. Bộ Định Lý Giá Trị Trung Bình (MVT Toolkit)
| Định lý | Điều kiện | Kết luận | Khi nào dùng |
|---------|-----------|----------|--------------|
| **Fermat** | f đạt cực trị tại c, f'(c) tồn tại | f'(c) = 0 | Tìm cực trị, bài toán "tồn tại c: f'(c)=0" |
| **Rolle** | f liên tục [a,b], khả vi (a,b), f(a)=f(b) | ∃c∈(a,b): f'(c)=0 | Bài toán "bằng 0", xây dựng hàm phụ |
| **Lagrange** | f liên tục [a,b], khả vi (a,b) | ∃c∈(a,b): f'(c) = (f(b)-f(a))/(b-a) | Liên hệ f(b)-f(a) với f'(c) |
| **Cauchy** | f,g liên tục [a,b], khả vi (a,b) | ∃c: (f(b)-f(a))g'(c) = (g(b)-g(a))f'(c) | Tỷ số đạo hàm, bài toán đối xứng |
| **Darboux** | f khả vi (a,b) | f' nhận mọi giá trị trung gian | Tính chất đạo hàm (không cần liên tục) |

### 2. Khai Triển Taylor - Phần Dư
- **Peano**: f(x₀+h) = f(x₀) + hf'(x₀) + ... + hⁿf⁽ⁿ⁾(x₀)/n! + o(hⁿ) — *dễ dùng cho limit h→0*
- **Lagrange**: Rₙ = f⁽ⁿ⁺¹⁾(c)(x-x₀)ⁿ⁺¹/(n+1)! — *Ưu tiên cho bất đẳng thức, ước lượng*
- **Cauchy**: Rₙ' = f⁽ⁿ⁺¹⁾(c')(x-x₀)(x-c')ⁿ/(n+1)! — *Ít dùng hơn*

> **Mẹo**: Khi bài cho "tồn tại c", nghĩ ngay đến **phần dư Lagrange**.

### 3. Quy Tắc L'Hospital (Mở Rộng)
- Đúng cho: limit 2 phía, limit tại ∞, dạng vô định ∞/∞, 0/0
- Điều kiện: f,g khả vi, g'(x)≠0, limit f'/g' tồn tại
- **Cảnh báo**: Không áp dụng vô tư — kiểm tra điều kiện trước!

### 4. Nguyên Hàm & Tích Phân (FTC)
- F(x) = ∫ₐˣ f(t)dt ⇒ F'(x) = f(x) (nếu f liên tục)
- Leibniz: d/dx ∫_{α(x)}^{β(x)} f(t)dt = f(β(x))β'(x) - f(α(x))α'(x)
- **Kỹ thuật bài tập tồn tại**: Xây dựng hàm phụ F(x) chứa tích phân → áp dụng Rolle/Lagrange

---

## 🧮 Bài Tập Điển Hình & Pattern Giải

### Nhóm 1: Định Lý GTTB (Bài 1-14, Chương 2.1)

| Bài | Pattern | Trick Quan Trọng |
|-----|---------|------------------|
| **B1** | f: [-π/2,π/2]→[-1,1], f'≥0 | Xét g(x)=arcsin(f(x)), dùng Lagrange |
| **B2** | f'(x₁) = f'(x₂)(a+b)/2x₂ + ... | Lagrange cho f, Cauchy cho f & x², x³ |
| **B3** | f⁽ᵏ⁾(b) sum / f⁽ᵏ⁾(a) sum = b-a | F(x) = (Σf⁽ᵏ⁾(x))e⁻ˣ → Rolle |
| **B4** | F∈C²(R) từ mảnh ghép | Match giá trị, đạo hàm cấp 1,2 tại 0 → hệ 3 ẩn |
| **B5** | f(0)=2, f'(0)=-2, f(1)=1 | g(x)=f²/2+f' → g(0)=0, tìm η: g(η)=0 (Rolle) |
| **B6** | f tăng, f' giảm, xₙ = Σf'(1/k²) | Lagrange: f'(1/k)-f'(1/(k+1)) ≥ f'(1/k)/(k(k+1)) |
| **B7** | f liên tục, khả vi trừ tập rời rạc | Lagrange trên [1/(k+1),1/k], αₖ = 1/k(k+1) |
| **B8** | \|g'f + f'\| ≤ λ\|f\|, f(a)=0 | F(x)=g(x)+ln f(x)-λx đơn điệu → f≡0 |
| **B9** | f'(0)=f'(1)=0, f(0)=0 | F(x)=f(x)/x (F(0)=0), F đạt min tại c∈(0,1) |
| **B10** | f''≥f, f(a)=f(b)=0 | Giả sử ∃x: f(x)>0 → max tại x₀, f''(x₀)≤0 mâu thuẫn |
| **B11** | f'<0, f(a)<0, f' > k > 0 | Lagrange: f(x)-f(a) = f'(c)(x-a) > k(x-a) |
| **B12** | f tăng, f''<0, a,b,c tam giác | f(a)+f(b) > f(a+b) > f(c) (dùng f''<0 ⇒ f' giảm) |
| **B13** | limit cùng nhau tại hai đầu | Rolle mở rộng: lim f(a⁺)=lim f(b⁻) ⇒ ∃c: f'(c)=0 |
| **B14** | f(a)=f(b)=0, f'(a),f'(b)>0 | f đạt max tại c∈(a,b) ⇒ f(c)>0, f'(c)=0 ≤0 ✓ |

### Nhóm 2: Taylor & L'Hospital (Bài 1-10, Chương 2.2)

| Bài | Pattern | Trick Quan Trọng |
|-----|---------|------------------|
| **B1** | f∈C³, f(-1)=f(0)=0, f(1)=1, f'(0)=0 | Taylor bậc 3 tại 0: f(x)=f''(0)x²/2 + f'''(c)x³/6 |
| **B2** | θ(h) từ Taylor bậc n, f⁽ⁿ⁺¹⁾(0)≠0 | So sánh Peano và Lagrange → lim θ(h) = 1/(n+1) |
| **B3** | f vô số nghiệm, \|f⁽ⁿ⁾\| = O(n!) | Bolzano-Weierstrass → x₀, quy nạp f⁽ᵏ⁾(x₀)=0, Taylor → f≡0 |
| **B4** | Bất đẳng thức √(aᵐ+x) ≥ ... | Taylor bậc 2 của (aᵐ+x)^(1/m) tại 0 |
| **B5** | f vô hạn khả vi, \|f⁽ⁿ⁾\|≤L, f⁽ᵏ⁾(0)=0 | Taylor Peano tại 0 → f(x)=o(xⁿ) ∀n → f≡0 |
| **B6** | Mₖ = sup\|f⁽ᵏ⁾\|, chứng minh M₁ ≤ √2 M₀M₂ | Taylor bậc 2 tại x±h, trừ vế → f'(x) bound |
| **B7** | f'' bounded, lim f(x)=0 ⇒ lim f'=0 | f(x+h)=f(x)+hf'(x)+h²f''(θ)/2, chọn h=√(2ε/M) |
| **B8** | xf(x)→0, xf''(x)→0 ⇒ xf'(x)→0 | Taylor f(x+1) tại x |
| **B9** | (i) f+f'→L ⇒ f→L | (eˣf)' = eˣ(f+f') → L'Hospital |
| **B9** | (ii) f+2xf'→L ⇒ f→L | (x²f)' = x²(f+2xf')? Kiểm tra lại |
| **B10** | f'''(x) = lim Δ³f/h³ | Khai triển Taylor bậc 3 tại x+h, x+2h, x+3h |

### Nhóm 3: Đạo Hàm & Tích Phân (Bài 1-4, Chương 2.3)

| Bài | Pattern | Trick Quan Trọng |
|-----|---------|------------------|
| **B1a** | ∫f=0, a≥0 ⇒ ∃c: ∫ₐᶜ f = f(c)/c | F(x)=e⁻ˣ²∫ₐˣ f(t)dt, Rolle |
| **B1b** | Tương tự, mũ 2007 | F(x)=x⁻²⁰⁰⁷∫ₐˣ f(t)dt |
| **B1c** | ∀α, ∃c: ∫ₐᶜ f = αf(c) | F(x)=e⁻ᵅˣ∫ₐˣ f(t)dt |
| **B2** | f,g>0 liên tục, ∀α ∃c: f(c)/∫ₐᶜ f - g(c)/∫꜀ᵇ g = α | F(x)=f(x)/∫ₐˣ f - g(x)/∫ₓᵇ g, limit ±∞ tại đầu |
| **B3** | ∃x₀: ∫꜀ᵇ f = x₀f(x₀) | F(x)=x∫ₓᵇ f(t)dt, Rolle |
| **B4** | ∀α∈[0,1] ∃c: ∫ₐᶜ f = α∫ₐᵇ f | F(x)=∫ₐˣ f, F(a)=0, F(b)=I, IVT |

---

## 📐 Công Thức Cần Nhớ (Cheatsheet)

### Taylor Peano (gần 0)
```
f(h) = f(0) + hf'(0) + h²f''(0)/2! + ... + hⁿf⁽ⁿ⁾(0)/n! + o(hⁿ)
```

### Taylor Lagrange (phần dư chuẩn)
```
f(x) = Σₖ₌₀ⁿ f⁽ᵏ⁾(x₀)(x-x₀)ᵏ/k! + f⁽ⁿ⁺¹⁾(c)(x-x₀)ⁿ⁺¹/(n+1)!
```

### Các Limit Căn Bản (L'Hospital)
```
lim_{x→0} sin x/x = 1
lim_{x→0} (eˣ-1)/x = 1
lim_{x→0} ln(1+x)/x = 1
lim_{x→0} (1+x)^α - 1/x = α
```

### Leibniz Rule
```
d/dx ∫_{α(x)}^{β(x)} f(t)dt = f(β(x))β'(x) - f(α(x))α'(x)
```

### Bất Đẳng Thức Cauchy-Schwarz (cho đạo hàm)
```
M₁ ≤ √(2 M₀ M₂)  với Mₖ = sup|f⁽ᵏ⁾|
```

---

## 🔗 Cross-Links (Liên Kết Vault)

### Notes Cùng Chủ Đề
- [[A collection of limits]] — 82 bài limit, bổ sung L'Hospital/Taylor
- [[giai tich 2006-2012]] — 35 bài Olympic Giải tích 2006-2012
- [[BDT tich phan 1]] / [[BDT tich phan 2]] — Bất đẳng thức tích phân
- [[Ly Thuyet Chuoi]] — Lý thuyết chuỗi (Taylor series mở rộng)

### Kỹ Thuật Liên Quan
- [[bai giang dai so - DHSP HCM]] — Đại số tuyến tính (vector space, linear map)
- [[luy thua ma tran]] — Lũy thừa ma trận (Cayley-Hamilton, Jordan)
- [[Ung Dung Caley - Hamilton]] — Ứng dụng Cayley-Hamilton

### Tags untuk Tìm Kiếm
`#olp/analysis` `#olp/mean-value-theorems` `#olp/taylor` `#olp/lhospital` `#olp/integrals` `#study/cheatsheet`

---

## 📝 Personal Study Notes

### Weak Spots to Drill
- [ ] **Bài 2.1 B6**: Kỹ thuật "telescoping" từ Lagrange + đơn điệu f' — *rất hay gặp OLP*
- [ ] **Bài 2.2 B2**: Tham số θ(h) trong Taylor — *thường hỏi limit θ(h) khi h→0*
- [ ] **Bài 2.2 B6**: Bất đẳng thức Landau-Kolmogorov M₁² ≤ 2M₀M₂ — *công thức phải thuộc lòng*
- [ ] **Bài 2.3 B1**: Xây dựng hàm mũ nhân tích phân — *pattern chuẩn cho bài "tồn tại c"*

### Patterns to Recognize Instantly
| Pattern nhận thấy | Action ngay |
|-------------------|-------------|
| "Tồn tại c ∈ (a,b) sao cho f'(c) = ..." | Xây dựng F(x) chứa f(x) hoặc tích phân → Rolle/Lagrange |
| "f vô hạn khả vi, bounded derivatives" | Taylor Peano → f là đa thức hoặc ≡0 |
| "Limit dạng 0/0 hoặc ∞/∞ có parameter" | L'Hospital hoặc Taylor bậc thấp |
| "∫f = 0, tìm c liên quan ∫f và f(c)" | F(x) = e^{kx}∫f hoặc x^k∫f → Rolle |
| "f'' ≥ f hoặc f'' ≤ f" | Test cực trị: max tại x₀ ⇒ f''(x₀)≤0 |

### Next Steps
1. **Làm lại B2.1 B3, B5, B6, B8** không nhìn lời giải (30')
2. **Viết cheatsheet** 1 trang A4: MVT toolkit + Taylor forms + Landau inequality
3. **Link sang [[A collection of limits]]** — so sánh cách dùng L'Hospital vs Taylor cho cùng bài limit
4. **Tìm thêm bài OLP** dạng "f'' ≥ f" (bất đẳng thức vi phân) — pattern B2.1 B10

---

## 📂 File Structure
```
olympic notes/tong hop bai giang/
├── bai giang ve ham so.md          ← THIS FILE
├── bai giang ve ham so.pdf         ← Source
├── bai giang dai DHSP HCM.md       ← Linear Algebra
├── A collection limits.md          ← 82 limit problems
├── giai tich 2006-2012.md          ← Olympic Analysis
├── BDT tich phan 1.md              ← Integral inequalities
├── BDT tich phan 2.md              ← More integral inequalities
└── luy thua tran.md                ← Matrix powers
```

---

*Created: 2026-11-20 | Source: bai giang ve ham so.pdf | Format: OLP study notes v1.0*