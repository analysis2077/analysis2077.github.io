---
title: 从变分原理到 Lax–Milgram：椭圆方程弱解存在性的统一视角
subtitle: 对称情形的 Dirichlet 能量极小化如何自然推广到一般非对称二阶椭圆算子
category: theory
date: "2026-11-28"
readTime: 10 分钟
tags: [理论专题, 椭圆 PDE, Lax–Milgram, 变分法]
summary: 梳理 Poisson 方程的 Dirichlet 能量泛函、Riesz 表示定理与 Lax–Milgram 定理之间的逻辑阶梯，并剖析强制性（Coercivity）与 Gårding 不等式在一般椭圆算子中的关键角色。
isNew: true
featured: true
---

## 一、对称情形：求解方程等价于寻找最低能量

考虑有界光滑区域 $U \subset \mathbb{R}^n$ 上的齐次 Dirichlet 问题：

$$
-\Delta u = f \quad \text{in } U, \qquad u = 0 \quad \text{on } \partial U
$$

在 $H_0^1(U)$ 上定义 Dirichlet 能量泛函：

$$
I[w] = \frac{1}{2} \int_U |Dw|^2 \, dx - \int_U f w \, dx
$$

直接计算沿任意检验方向 $v \in H_0^1(U)$ 的一阶变分 $\left. \frac{d}{d\varepsilon} I[u + \varepsilon v] \right|_{\varepsilon = 0} = 0$，立刻得到弱解方程：

$$
B[u, v] := \int_U Du \cdot Dv \, dx = \int_U f v \, dx \qquad \forall\, v \in H_0^1(U)
$$

因为 $B[u, v]$ 对称且由 Poincaré 不等式等价于 $H_0^1(U)$ 上的内积，Riesz 表示定理（或凸泛函的直接变分法）立刻保证弱解存在且唯一。

## 二、当漂移项打破对称性：为什么需要 Lax–Milgram？

对一般散度型二阶一致椭圆算子

$$
Lu = -\sum_{i} \partial_i \left( a^{ij} \partial_j u \right) + \sum_{i} b^i \partial_i u + c u
$$

一阶漂移项 $b^i \partial_i u$ 导致双线性形式 $B[u, v]$ **不再对称**——此时不再存在一个简单能量泛函使其 Euler–Lagrange 方程恰好是 $Lu = f$，Riesz 表示定理无法直接套用。

**Lax–Milgram 定理**用极其纯粹的泛函几何补上了这一块拼图：只要 Hilbert 空间 $H$ 上的双线性形式 $B : H \times H \to \mathbb{R}$ 满足两条性质：

1. **有界性（连续性）**：$|B[u, v]| \le \alpha \|u\| \, \|v\|$
2. **强制性（Coercivity）**：$\beta \|u\|^2 \le B[u, u]$（$\beta > 0$）

则对任意有界线性泛函 $f \in H^*$，存在唯一的 $u \in H$ 满足 $B[u, v] = \langle f, v \rangle$（$\forall\, v \in H$），且带先验稳定估计 $\|u\| \le \tfrac{1}{\beta} \|f\|_{H^*}$。

## 三、证明核心：压缩映射的巧妙构造

记线性算子 $A : H \to H$ 满足 $B[u, v] = (Au, v)$。关键观察在于只需构造映射 $T(w) = w - \rho (Aw - z)$（其中 $(z, v) = \langle f, v \rangle$）：

- 由强制性与有界性可得 $\|T(w_1) - T(w_2)\|^2 \le \left(1 - 2\rho\beta + \rho^2 \alpha^2\right) \|w_1 - w_2\|^2$；
- 只要选取小步长 $0 < \rho < \tfrac{2\beta}{\alpha^2}$，括号内系数严格小于 1，$T$ 即为压缩映射；
- 由 Banach 不动点定理，存在唯一不动点 $u$，恰好满足 $Au = z$，即 $B[u, v] = \langle f, v \rangle$。

## 四、当低阶项破坏强制性：迈向 Fredholm 择一性

如果零阶系数 $c(x)$ 允许取负值（例如 Helmholtz 算子 $-\Delta - \lambda$），直接强制性不再成立，但仍满足 **Gårding 能量不等式**：

$$
\beta \|u\|_{H_0^1}^2 \le B[u, u] + \gamma \|u\|_{L^2}^2
$$

把 $+\gamma u$ 移到算子内部得到强制算子 $L_\gamma = L + \gamma I$，再用 $L_\gamma^{-1}$ 左乘原方程并结合 **Rellich–Kondrachov 紧嵌入** $H_0^1(U) \hookrightarrow\hookrightarrow L^2(U)$，问题瞬间化为 $H_0^1$ 上的**紧算子方程** $(I - K) u = g$——于是存在性与唯一性的二择一结构被 Fredholm 择一性彻底揭示。

这条从 **变分极小 → Riesz → Lax–Milgram → Gårding + 紧嵌入 → Fredholm** 的阶梯，正是整个线性椭圆 PDE 理论最稳固的骨架。
