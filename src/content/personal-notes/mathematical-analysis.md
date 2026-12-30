---
order: 1
abbr: MA
title: 数学分析
enTitle: Mathematical Analysis
branch: 分析与方程
status: wip
totalPages: 1120
plannedPages: 约 1200 页
date: "2026-11-28"
tags: [实数完备性, 多元微积分, 含参积分, Fourier 级数]
summary: 从实数公理化构造出发，系统推进至一元与多元微积分、级数收敛判别、含参量反常积分与外微分流形初阶；按 4 卷拆册编排，便于单卷秒开阅读。
lead: 本系列是整座档案馆体量最庞大的基础分析长卷（规划逾 1200 页）。为兼顾检索与加载体验，正文拆分为 4 卷独立 PDF 并同步提供完整合订本直链（后续大体积成稿建议托管于 GitHub Releases）。
cover: /assets/scene-bluesky-117592618.jpg
fullPdf: /assets/pdf/placeholder.pdf
fullSize: 9.4 MB（合订本占位）
version: v2.4
featured: true
volumes:
  - vol: Vol. I
    title: 实数完备性、极限与一元微分学
    chapters: 第 1 – 5 章
    pages: 296
    size: 2.4 MB
    status: done
    pdf: /assets/pdf/placeholder.pdf
    desc: Dedekind 分割与 Cauchy 序列构造、实数六大等价定理循环证明、一致连续性与 Taylor 余项的精细估计。
    highlightThm: 定理 1.12（Heine–Borel 有限覆盖定理）：ℝⁿ 中集合 K 紧致当且仅当 K 有界且闭。
    formula: "K ⊆ ⋃_{α∈Λ} U_α  ⇒  ∃ α₁,…,α_m,  K ⊆ ⋃_{k=1}^m U_{α_k}"
  - vol: Vol. II
    title: Riemann 积分、数项级数与函数列一致收敛
    chapters: 第 6 – 10 章
    pages: 284
    size: 2.3 MB
    status: done
    pdf: /assets/pdf/placeholder.pdf
    desc: Darboux 上下和、可积性的 Lebesgue 刻画、函数项级数逐项微积交换条件及 Weierstrass 多项式逼近。
    highlightThm: 定理 9.8（Dini 定理）：紧集上单调且逐点收敛于连续函数的连续函数列必一致收敛。
    formula: "f_n ↓ f (逐点) 且 f_n, f ∈ C(K)  ⇒  sup_{x∈K} |f_n(x) − f(x)| → 0"
  - vol: Vol. III
    title: 多元微积分、隐函数定理与极值几何
    chapters: 第 11 – 15 章
    pages: 278
    size: 2.4 MB
    status: done
    pdf: /assets/pdf/placeholder.pdf
    desc: 压缩映射不动点方法统一证明反函数与隐函数定理、Morse 引理初探与 Lagrange 乘数法的几何表述。
    highlightThm: 定理 13.4（隐函数定理）：若 D_y F(x₀, y₀) 可逆，则方程 F(x, y) = 0 在邻域内唯一确定光滑解 y = g(x)。
    formula: "Dg(x₀) = −[D_y F(x₀, y₀)]⁻¹ D_x F(x₀, y₀)"
  - vol: Vol. IV
    title: 重积分、含参反常积分、微分形式与 Fourier 分析
    chapters: 第 16 – 20 章
    pages: 262
    size: 2.3 MB
    status: wip
    pdf: /assets/pdf/placeholder.pdf
    desc: 曲线曲面积分统一于一般 Stokes 定理、Gamma/Beta 特殊函数与 Fourier 级数点态收敛（Dirichlet–Jordan 判别法）。
    highlightThm: 定理 18.9（一般 Stokes 公式）：对带边定向光滑流形 M 与紧支光滑 (n−1)-形式 ω，有边界积分恒等式。
    formula: "∫_M dω = ∫_{∂M} ω"
references:
  - "V. A. Zorich, Mathematical Analysis I & II (Springer)"
  - "W. Rudin, Principles of Mathematical Analysis"
  - "卓里奇 / 梅加强《数学分析》课堂增补笔记"
---
