---
code: MATH-104
title: 高等代数与空间解析几何课堂讲义
enTitle: Advanced Algebra & Analytic Geometry
stage: undergrad
term: 2023 秋 – 2024 春
instructor: 主讲教授（待替换）
textbook: 丘维声《高等代数》
tags: [线性空间, Jordan 标准形, 欧氏空间, 二次型]
status: done
date: "2025-05-10"
pages: 142
size: 2.8 MB
pdf: /assets/pdf/placeholder.pdf
summary: 梳理多项式环、矩阵秩不等式、线性变换不变子空间、Jordan 标准形构造与酉空间谱定理，附典型计算与证明套路。
lead: 本科一年级高等代数双学期课堂笔记，刻意强化了线性变换的几何观与多项式因式分解的抽象结构联系。
isNew: false
featured: false
toc:
  - title: 第一章 · 多项式与行列式计算技巧
    page: 1
    desc: 辗转相除、不可约判别与分块矩阵 Schur 补恒等式。
    thm: 恒等式 1.5（Schur 补行列式公式）：当 A 可逆时，分块矩阵行列式可约化为较低阶乘积。
    formula: "det [A B; C D] = det(A) · det(D − C A⁻¹ B)"
  - title: 第二章 · 线性变换与 Jordan 标准形
    page: 54
    desc: 极小多项式、Hamilton–Cayley 定理、根子空间分解与初等因子计算。
    thm: 定理 2.9（Hamilton–Cayley 定理）：有限维线性变换满足自身特征多项式方程。
    formula: "χ_T(T) = 0,   χ_T(λ) = det(λI − T)"
  - title: 第三章 · 欧氏空间、酉空间与正规算子
    page: 102
    desc: Gram–Schmidt 正交化、实对称矩阵正交相似对角化与奇异值分解 SVD。
    thm: 定理 3.6（有限维谱定理）：复内积空间上算子酉对角化当且仅当其为正规算子。
    formula: "T*T = TT*  ⇔  ∃ 酉阵 U,  U*TU = diag(λ₁,…,λ_n)"
exams:
  - term: 2024 春季期末
    scope: 不变子空间、Jordan 块与二次型惯性定理
    page: 128
    note: 整理了压轴题两种线性证明
---
