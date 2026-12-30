---
order: 6
abbr: FA
title: 泛函分析
enTitle: Functional Analysis
branch: 分析与方程
status: wip
totalPages: 940
plannedPages: 约 1050 页
date: "2026-11-28"
tags: [Banach 空间, 弱拓扑, 紧算子, 谱定理]
summary: 从度量与赋范空间三大基本定理出发，深入弱拓扑与 Banach–Alaoglu 紧性、Hilbert 空间与紧算子 Fredholm 择一性、无界自伴算子谱定理及分布理论。
lead: 以 Brezis 与 Rudin 为双线对照，强调“弱收敛紧性如何服务于非线性 PDE 变分极小化”与“算子谱分解的几何含义”。
cover: /assets/scene-rifle-105993307.jpg
fullPdf: /assets/pdf/placeholder.pdf
fullSize: 7.8 MB（合订本占位）
version: v1.9
featured: false
volumes:
  - vol: Vol. I
    title: Banach 空间几何与三大基本定理
    chapters: 第 1 – 4 章
    pages: 312
    size: 2.6 MB
    status: done
    pdf: /assets/pdf/placeholder.pdf
    desc: Baire 纲定理、Hahn–Banach 保范延拓与凸集分离几何形式、一致有界原理、开映射定理与闭图像定理。
    highlightThm: 定理 2.4（Hahn–Banach 凸集分离定理）：不相交的非空凸集（一紧一闭）可被连续线性泛函严格分离。
    formula: "sup_{x∈A} f(x) < α < inf_{y∈B} f(y)"
  - vol: Vol. II
    title: 弱拓扑、自反性与 Hilbert 空间算子
    chapters: 第 5 – 8 章
    pages: 318
    size: 2.6 MB
    status: done
    pdf: /assets/pdf/placeholder.pdf
    desc: 弱拓扑与弱*拓扑、Banach–Alaoglu 单位球弱*紧性、Eberlein–Šmulian 定理、Riesz 表示与 Lax–Milgram 定理。
    highlightThm: 定理 5.9（Banach–Alaoglu 定理）：任意赋范空间的对偶闭单位球 B_{X*} 在弱*拓扑下是紧致的。
    formula: "B_{X*} = { φ ∈ X* : ‖φ‖ ≤ 1 }  在 σ(X*, X) 下紧"
  - vol: Vol. III
    title: 紧算子、无界自伴算子谱定理与半群初阶
    chapters: 第 9 – 12 章
    pages: 310
    size: 2.6 MB
    status: wip
    pdf: /assets/pdf/placeholder.pdf
    desc: Riesz–Schauder 理论、Fredholm 择一性、有界与无界自伴算子的投影值测度谱分解，以及 Hille–Yosida 算子半群定理。
    highlightThm: 定理 11.2（自伴算子谱定理）：Hilbert 空间上任一自伴算子 T 均可唯一表示为关于投影值测度 E 的积分。
    formula: "T = ∫_{σ(T)} λ dE(λ)"
references:
  - "H. Brezis, Functional Analysis, Sobolev Spaces and Partial Differential Equations"
  - "W. Rudin, Functional Analysis"
  - "M. Reed & B. Simon, Methods of Modern Mathematical Physics Vol. I"
---
