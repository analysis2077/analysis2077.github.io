---
order: 2
abbr: ODE
title: 常微分方程
enTitle: Ordinary Differential Equations
branch: 分析与方程
status: done
totalPages: 640
plannedPages: 约 700 页
date: "2026-11-24"
tags: [存在唯一性, 线性系统, 稳定性, 动力系统]
summary: 围绕初值问题适定性、线性系统基本解矩阵、Poincaré–Bendixson 平面定性理论与 Lyapunov 稳定性展开，兼顾严格证明与相平面直觉。
lead: 笔记刻意跳出零碎的初等积分技巧，以流（Flow）与相空间几何为主轴重塑 ODE 体系，衔接后续的偏微分方程与动力系统。
cover: /assets/scene-classroom-94743945.jpg
fullPdf: /assets/pdf/placeholder.pdf
fullSize: 5.6 MB（合订本占位）
version: v1.8
featured: false
volumes:
  - vol: Vol. I
    title: 初值问题适定性与解对初值的依赖性
    chapters: 第 1 – 4 章
    pages: 218
    size: 1.9 MB
    status: done
    pdf: /assets/pdf/placeholder.pdf
    desc: Picard–Lindelöf 压缩映射证明、Peano 存在性（Ascoli–Arzelà）、最大存在区间延拓定理与 Gronwall 不等式。
    highlightThm: 引理 2.3（Gronwall 不等式）：由积分型线性微分不等式直接控制解的指数增长上界。
    formula: "u(t) ≤ α + ∫_{t₀}^t β(s) u(s) ds  ⇒  u(t) ≤ α exp(∫_{t₀}^t β(s) ds)"
  - vol: Vol. II
    title: 线性微分方程组、Floquet 理论与边值问题
    chapters: 第 5 – 8 章
    pages: 212
    size: 1.8 MB
    status: done
    pdf: /assets/pdf/placeholder.pdf
    desc: 矩阵指数与 Jordan 标准形、Liouville 公式、周期系数 Floquet 乘子以及 Sturm–Liouville 特征值展开。
    highlightThm: 定理 5.7（Liouville 公式）：基本解矩阵行列式由系数矩阵的迹唯一决定。
    formula: "det Φ(t) = det Φ(t₀) · exp(∫_{t₀}^t tr A(s) ds)"
  - vol: Vol. III
    title: 平面定性理论、极限环与 Lyapunov 稳定性
    chapters: 第 9 – 12 章
    pages: 210
    size: 1.9 MB
    status: done
    pdf: /assets/pdf/placeholder.pdf
    desc: 线性化 Hartman–Grobman 思想、Poincaré–Bendixson 定理、Bendixson–Dulac 判据与中心流形初探。
    highlightThm: 定理 10.4（Poincaré–Bendixson 定理）：平面自治系统有界正半轨的 ω-极限集若不含平衡点，则必为周期轨。
    formula: "ω(x) ∩ Fix(Φ) = ∅  ⇒  ω(x) 为闭合极限环"
references:
  - "V. I. Arnold, Ordinary Differential Equations"
  - "G. Teschl, Ordinary Differential Equations and Dynamical Systems"
  - "L. Perko, Differential Equations and Dynamical Systems"
---
