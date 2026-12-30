---
order: 4
abbr: BPDE
title: 基础偏微分方程
enTitle: Basic Partial Differential Equations
branch: 分析与方程
status: wip
totalPages: 860
plannedPages: 约 1000 页
date: "2026-11-27"
tags: [Laplace 方程, 热传导方程, 波动方程, Sobolev 空间]
summary: 系统覆盖四大经典线性方程的表示公式、极值原理与能量估计，并过渡至分布理论、Sobolev 嵌入与二阶椭圆方程弱解理论。
lead: 对照 Evans 第一部分与第二部分核心章节自成体系：先吃透古典解的显式核函数与极值原理，再自然引入 Sobolev 空间与变分框架。
cover: /assets/scene-shrine-151960212.jpg
fullPdf: /assets/pdf/placeholder.pdf
fullSize: 7.3 MB（合订本占位）
version: v1.6
featured: true
volumes:
  - vol: Vol. I
    title: 一阶方程特征线法与四类经典方程表示公式
    chapters: 第 1 – 4 章
    pages: 298
    size: 2.5 MB
    status: done
    pdf: /assets/pdf/placeholder.pdf
    desc: 输运方程、Laplace 基本解与 Poisson 核、热核平滑效应、d'Alembert / Kirchhoff / Poisson 波动方程解公式与有限传播速度。
    highlightThm: 定理 2.5（调和函数平均值性质）：调和函数在球心处的值等于其在球面及球体上的积分平均值。
    formula: "u(x) = ⨍_{∂B(x,r)} u(y) dS(y) = ⨍_{B(x,r)} u(y) dy"
  - vol: Vol. II
    title: 极值原理、能量方法与 Fourier 变换求解
    chapters: 第 5 – 8 章
    pages: 274
    size: 2.3 MB
    status: done
    pdf: /assets/pdf/placeholder.pdf
    desc: Hopf 强极值原理、Harnack 不等式、能量守恒与唯一性、Schwartz 缓增分布空间上的基本解构造。
    highlightThm: 定理 6.2（波动方程有限传播速度）：若初值在球 B(x₀, t₀) 内恒为零，则解在向后特征锥 C(x₀, t₀) 内恒为零。
    formula: "e(t) := ½ ∫_{B(x₀, t₀−t)} (u_t² + |Du|²) dx  ⇒  e′(t) ≤ 0"
  - vol: Vol. III
    title: Sobolev 空间基础与二阶椭圆方程弱解理论
    chapters: 第 9 – 12 章
    pages: 288
    size: 2.5 MB
    status: wip
    pdf: /assets/pdf/placeholder.pdf
    desc: 弱导数、逼近与延拓定理、Gagliardo–Nirenberg–Sobolev 嵌入、Rellich–Kondrachov 紧性、Lax–Milgram 与内部 H² 正则性。
    highlightThm: 定理 10.3（Gagliardo–Nirenberg–Sobolev 不等式）：当 1 ≤ p < n 时，W^{1,p}(ℝⁿ) 连续嵌入 L^{p*}(ℝⁿ)。
    formula: "‖u‖_{L^{p*}(ℝⁿ)} ≤ C ‖Du‖_{L^p(ℝⁿ)},   p* = np / (n − p)"
references:
  - "L. C. Evans, Partial Differential Equations (2nd ed.)"
  - "D. Gilbarg & N. S. Trudinger, Elliptic Partial Differential Equations of Second Order"
  - "韩青《偏微分方程讲义》"
---
