---
order: 5
abbr: MI
title: 测度与积分
enTitle: Measure and Integral
branch: 分析与方程
status: done
totalPages: 780
plannedPages: 约 800 页
date: "2026-11-26"
tags: [外测度, Lebesgue 积分, 微分理论, Lᵖ 空间]
summary: 从抽象测度空间与 Carathéodory 扩张出发，覆盖三大收敛定理、乘积测度 Fubini–Tonelli、Radon–Nikodym 分解、微分理论与 Hausdorﬀ 测度初阶。
lead: 专为打通实分析、概率论与现代 PDE 的底层语言而写，每一章均配套“反例清单”（如打字机序列、Cantor–Lebesgue 奇异函数、不可换序重积分）。
cover: /assets/scene-bluesky-117592618.jpg
fullPdf: /assets/pdf/placeholder.pdf
fullSize: 6.5 MB（合订本占位）
version: v2.1
featured: false
volumes:
  - vol: Vol. I
    title: σ-代数、外测度扩张与 Lebesgue 积分构造
    chapters: 第 1 – 4 章
    pages: 266
    size: 2.2 MB
    status: done
    pdf: /assets/pdf/placeholder.pdf
    desc: 单调类定理、Carathéodory 扩张、Borel 测度正则性、Egorov 与 Lusin 定理，以及 MCT / Fatou / DCT 三大收敛定理。
    highlightThm: 定理 4.5（Lebesgue 控制收敛定理）：若 f_n → f a.e. 且 |f_n| ≤ g ∈ L¹(μ)，则极限与积分可交换。
    formula: "lim_{n→∞} ∫_X f_n dμ = ∫_X f dμ"
  - vol: Vol. II
    title: 乘积测度、符号测度与 Lebesgue 微分理论
    chapters: 第 5 – 8 章
    pages: 258
    size: 2.1 MB
    status: done
    pdf: /assets/pdf/placeholder.pdf
    desc: Fubini–Tonelli 定理、Hahn–Jordan 分解、Radon–Nikodym 导数、Hardy–Littlewood 极大函数与绝对连续函数微积分基本定理。
    highlightThm: 定理 7.4（Lebesgue 微分定理）：对局部可积函数 f ∈ L¹_{loc}(ℝⁿ)，几乎处处成立球平均收敛。
    formula: "lim_{r→0⁺} ⨍_{B(x,r)} |f(y) − f(x)| dy = 0   (a.e. x ∈ ℝⁿ)"
  - vol: Vol. III
    title: Lᵖ 空间、Riesz 表示与 Hausdorff 测度选讲
    chapters: 第 9 – 11 章
    pages: 256
    size: 2.2 MB
    status: done
    pdf: /assets/pdf/placeholder.pdf
    desc: Hölder / Minkowski 不等式、Lᵖ 完备性与对偶空间、Riesz–Markov–Kakutani 表示定理与几何测度论入门（面积/余面积公式动机）。
    highlightThm: 定理 9.7（Riesz 表示定理 · Lᵖ 空间）：当 1 ≤ p < ∞ 且测度 σ-有限时，(Lᵖ)* 等距同构于 L^q（1/p + 1/q = 1）。
    formula: "Λ(f) = ∫_X f g dμ,   ‖Λ‖ = ‖g‖_q"
references:
  - "G. B. Folland, Real Analysis: Modern Techniques and Their Applications"
  - "E. M. Stein & R. Shakarchi, Real Analysis"
  - "L. C. Evans & R. F. Gariepy, Measure Theory and Fine Properties of Functions"
---
