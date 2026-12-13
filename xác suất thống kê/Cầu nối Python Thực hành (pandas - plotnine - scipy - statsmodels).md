---
tags:
  - probability-statistics
  - python
  - pandas
  - plotnine
  - scipy
  - statsmodels
---

# Cầu nối Python Thực hành (pandas - plotnine - scipy - statsmodels)

Quay lại: [[MOC - Xác suất thống kê]] | Xem thêm: [[Sổ tay ôn thi - Xác suất thống kê]] | Nguồn: `week03_SeoulBike_HuongDanDocFile.ipynb`, `week09–14_thuc_hanh.ipynb`

> [!abstract] Mục đích tài liệu
> Tổng hợp toàn bộ các mẫu code Python chuẩn xuất hiện trong bài giảng và notebook thực hành của `UET.MAT1052`, giúp tra cứu nhanh khi làm bài tập thực hành hoặc đọc output trong đề thi.

---

## 1. Đọc & Khám phá dữ liệu (`pandas` — Tuần 01–04)

```python
from pathlib import Path
import pandas as pd

# Đọc file an toàn theo đường dẫn tương đối của thư mục script/notebook
DATA_PATH = Path("datasets/penguins.csv")
df = pd.read_csv(DATA_PATH, encoding="utf-8")

df.shape              # (số hàng, số cột)
df.columns            # tên các biến
df.dtypes             # kiểu lưu trữ (chú ý int64 chưa chắc là biến số!)
df.head()
df.describe()         # thống kê mô tả các cột số

# Bảng liên hợp & phân phối có điều kiện theo hàng
pd.crosstab(df["species"], df["island"], margins=True)
pd.crosstab(df["species"], df["island"], normalize="index")

# Tổng hợp theo nhóm
df.groupby("species")["body_mass_g"].agg(["count", "mean", "median", "std"])
```

---

## 2. Trực quan hóa bằng Ngữ pháp đồ họa (`plotnine` — Tuần 03)

```python
from plotnine import (
    ggplot, aes, geom_bar, geom_histogram, geom_boxplot,
    geom_point, geom_smooth, facet_wrap, labs, theme_minimal
)

# 1. Biểu đồ cột tỷ lệ có điều kiện (2 biến phân loại)
(ggplot(df, aes(x="island", fill="species"))
 + geom_bar(position="fill")
 + labs(y="Tỷ lệ"))

# 2. Histogram phân lớp theo nhóm
(ggplot(df, aes(x="body_mass_g"))
 + geom_histogram(bins=20)
 + facet_wrap("~ species"))

# 3. Scatterplot + đường hồi quy tuyến tính OLS
(ggplot(df, aes(x="Graduates", y="Poverty"))
 + geom_point()
 + geom_smooth(method="lm", se=False))
```

---

## 3. Phân phối xác suất, Khoảng tin cậy & Kiểm định (`scipy.stats` — Tuần 06–11)

> [!warning] Tham số `scale` trong `scipy.stats.norm`
> Trong bài toán lý thuyết viết $\mathcal{N}(\mu, \sigma^2)$ (tham số 2 là **phương sai**), nhưng `scipy.stats.norm(loc=mu, scale=sigma)` nhận **độ lệch chuẩn $\sigma$**!

```python
import numpy as np
from scipy import stats

# --- Phân phối rời rạc & liên tục ---
stats.binom.pmf(k=3, n=10, p=0.4)        # P(X = 3) với Binom(10, 0.4)
stats.binom.cdf(k=3, n=10, p=0.4)        # P(X <= 3)
stats.hypergeom.pmf(k=2, M=50, n=10, N=5)# M=tổng N, n=số vật loại 1 K, N=cỡ mẫu rút
stats.poisson.pmf(k=4, mu=2.5)           # Pois(lambda = 2.5)

stats.norm.cdf(1.96, loc=0, scale=1)     # P(Z <= 1.96)
stats.norm.ppf(0.975, loc=0, scale=1)    # z_{0.025} ≈ 1.960
stats.expon.sf(3, scale=1/0.5)           # P(X > 3) với Exp(lambda=0.5), scale = 1/lambda
stats.t.ppf(0.975, df=15)                # t_{0.025, 15} ≈ 2.131

# --- Khoảng tin cậy (CI) ---
# CI 95% cho tỷ lệ p
n, phat = 1000, 0.887
se_p = np.sqrt(phat * (1 - phat) / n)
z_crit = stats.norm.ppf(1 - 0.05 / 2)
ci_p = (phat - z_crit * se_p, phat + z_crit * se_p)

# --- Kiểm định giả thuyết ---
stats.ttest_1samp(sample, popmean=100)                 # 1-sample t-test
stats.ttest_ind(g1, g2, equal_var=False)               # Welch t-test (mặc định)
stats.ttest_ind(g1, g2, equal_var=True)                # Pooled t-test
stats.ttest_rel(before, after)                         # Paired t-test
stats.binomtest(k=14, n=20, p=0.5)                     # Kiểm định nhị thức chính xác
stats.chisquare(f_obs=[30, 45, 25], f_exp=[33.3, 33.3, 33.4])  # Chi2 độ phù hợp
stats.chi2_contingency(contingency_table)              # Chi2 tính độc lập

# Kiểm định F so sánh 2 phương sai (mẫu chuẩn độc lập)
F_stat = s2_1 / s2_2
p_val_F = 2 * min(stats.f.cdf(F_stat, n1 - 1, n2 - 1), stats.f.sf(F_stat, n1 - 1, n2 - 1))
```

---

## 4. Mô phỏng Bootstrap & Kiểm định Hoán vị (Tuần 10)

```python
rng = np.random.default_rng(42)

# 1. Bootstrap CI 95% cho trung vị (hoặc thống kê bất kỳ)
B = 5000
boot_stats = np.array([
    np.median(rng.choice(sample, size=len(sample), replace=True))
    for _ in range(B)
])
ci_boot = np.percentile(boot_stats, [2.5, 97.5])

# 2. Permutation Test cho hiệu trung bình 2 nhóm (n1, n2)
pooled = np.concatenate([g1, g2])
obs_diff = np.mean(g1) - np.mean(g2)
n1 = len(g1)
perm_diffs = []
for _ in range(B):
    shuffled = rng.permutation(pooled)
    perm_diffs.append(np.mean(shuffled[:n1]) - np.mean(shuffled[n1:]))
p_val = np.mean(np.abs(perm_diffs) >= abs(obs_diff))
```

---

## 5. Hồi quy tuyến tính, VIF & Logistic (`statsmodels` — Tuần 04, 14–15)

```python
import statsmodels.api as sm
import statsmodels.formula.api as smf
from statsmodels.stats.outliers_influence import variance_inflation_factor

# Hồi quy tuyến tính đơn / đa biến / có tương tác
m1 = smf.ols("Poverty ~ Graduates", data=df).fit()
m2 = smf.ols("y ~ x1 + x2 + x1:x2", data=df).fit()   # thêm biến tương tác
print(m1.summary())                                   # R^2, Adj R^2, b_j, SE, t, p-value

# Tính VIF kiểm tra đa cộng tuyến
X = sm.add_constant(df[["x1", "x2", "x3"]])
vifs = [variance_inflation_factor(X.values, i) for i in range(1, X.shape[1])]

# Hồi quy Logistic cho kết quả nhị phân (0/1)
logit_mod = smf.logit("y_bin ~ x1 + x2", data=df).fit()
probs = logit_mod.predict(df_val)
preds = (probs >= 0.5).astype(int)
```
