---
code: MATH-206
title: 常微分方程与复变函数课堂笔记
enTitle: ODE & Complex Variables Lecture Notes
stage: undergrad
term: 2024 秋 – 2025 春
instructor: 主讲教授（待替换）
textbook: 丁同仁《常微分方程》 / 史济怀《复变函数》
tags: [ODE, 复变函数, 留数定理, 稳定性]
status: done
date: "2025-07-02"
pages: 128
size: 2.6 MB
pdf: /assets/pdf/placeholder.pdf
summary: 合并归档本科大二两门核心分析课程的课堂推导、留数实积分计算清单与平面奇点相图分类表。
lead: 保留课程作业中最容易出错的支割线选取、围道形变细节以及常系数线性微分方程组的矩阵指数技巧。
isNew: false
featured: false
toc:
  - title: 上篇 · 常微分方程基础与定性相图
    page: 1
    desc: 存在唯一性、常系数线性系统与平面平衡点分类。
    thm: 定理 1.4（Picard 迭代收敛）：满足局部 Lipschitz 条件的初值问题在局部区间存在唯一解。
    formula: "y_{n+1}(t) = y₀ + ∫_{t₀}^t f(s, y_n(s)) ds"
  - title: 下篇 · 复变函数与留数计算专题
    page: 66
    desc: Cauchy 积分定理、孤立奇点分类、留数计算广义积分与共形映射示例。
    thm: 定理 2.7（留数定理）：亚纯函数沿简单闭围道积分等于内部各奇点留数之和乘以 2πi。
    formula: "∮_γ f(z) dz = 2πi ∑_{k} Res(f, z_k)"
exams:
  - term: 2025 春季期末
    scope: 留数实积分、幅角原理与线性 ODE 系统
    page: 112
    note: 附围道画图与估计细节
---
