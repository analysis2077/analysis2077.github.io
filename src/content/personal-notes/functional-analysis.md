---
order: 6
abbr: FA
title: 泛函分析
enTitle: Functional Analysis
branch: 分析与方程
status: done
totalPages: 762
date: "2026-12-28"
tags: [Hahn–Banach, 弱拓扑, Hilbert 空间, 紧算子, Hille–Yosida]
summary: "以 Bressan 讲义打底、Brezis 为主线：Banach 空间与有界算子、Hahn–Banach 与对偶、弱拓扑与自反性、Lᵖ 与 Hilbert 空间、紧算子谱分解、Hille–Yosida 定理和一维 Sobolev 空间。"
lead: "先补足 Banach 空间与算子基础，再进入 Brezis 的核心结构；配合 Folland 与 Conway 做补充，侧重分析、PDE 与演化方程中反复出现的工具。"
overview:
  - "本册面向分析与偏微分方程方向的泛函分析研究生入门课。前两章以 Bressan 的讲义为基础，补齐赋范空间、Banach 空间、有界线性算子与对偶；此后以 Brezis 为主要讲述线索。"
  - "内容依次经过 Hahn–Banach 定理、Baire 纲的三个基本推论、弱拓扑与自反性、Lᵖ 空间、Hilbert 空间、紧算子与谱分解、Hille–Yosida 定理，最后以一维 Sobolev 空间与边值问题、泛函分析选讲收尾。"
readingRoute:
  - "前两章建立赋范空间、Banach 空间、有界算子与对偶的语言，后续内容默认掌握这些基础；熟悉者可快速通过，但完备性、商空间、算子范数、对偶与伴随仍值得保留。"
  - "Hahn–Banach 定理与 Baire 纲的三个基本推论构成第一大理论块，应在弱拓扑之前学习，因为后者反复使用对偶空间与分离工具。"
  - "弱/弱*拓扑、自反性与紧性为 Lᵖ 空间的学习提供概念基础；Hilbert 空间与紧算子构成紧密相连的第二大块：投影、Riesz 表示、变分方法、Fredholm 理论与谱分解。"
  - "Hille–Yosida 章可视为抽象演化方程的第一入口；最后一章的一维 Sobolev 空间把抽象理论与微分方程重新连接起来。"
  - "以偏微分方程为主要目标时，应特别关注弱紧性、Lᵖ 对偶、Lax–Milgram、紧算子、谱分解与 Hille–Yosida；这些机制会原样反复出现在后续的分布、Sobolev/函数空间、椭圆方程与演化问题中。"
cover: /assets/notes/cover-fa.jpg
coverPosition: "center 18%"
bookCover: "/assets/notes/full-cover-fa.jpg"
sourceUrl: "https://github.com/analysis2077/analysis-and-differential-equations-notes/tree/main/Functional%20Analysis"
fullPdf: https://github.com/analysis2077/analysis-and-differential-equations-notes/releases/download/v1.3.0/Functional-Analysis.pdf
fullSize: "11.1 MB"
version: v1
featured: false
stats:
  - label: "定义"
    value: 59
  - label: "定理类"
    value: 219
  - label: "证明"
    value: 197
  - label: "证明思路"
    value: 99
  - label: "例"
    value: 29
  - label: "习题"
    value: 174
  - label: "问题"
    value: 45
  - label: "解答"
    value: 112
volumes:
  - vol: 全一册
    title: 泛函分析
    chapters: "第 1 – 11 章 · 73 节"
    pages: 762
    size: "11.1 MB"
    status: done
    pdf: https://github.com/analysis2077/analysis-and-differential-equations-notes/releases/download/v1.3.0/Functional-Analysis.pdf
    desc: "11 章 73 节。赋范空间与 Banach 空间、有界线性算子与对偶、Hahn–Banach 定理与共轭凸函数、Banach 算子定理、弱拓扑与自反性、Lᵖ 空间、Hilbert 空间、紧算子与谱分解、Hille–Yosida 定理、一维 Sobolev 空间与边值问题、泛函分析选讲。"
    chapterList:
      - no: "1"
        title: "Normed and Banach Spaces"
        zhTitle: "赋范空间与 Banach 空间"
        sections: 5
        startPage: 1
      - no: "2"
        title: "Bounded Linear Operators and Dual Spaces"
        zhTitle: "有界线性算子与对偶空间"
        sections: 7
        startPage: 25
      - no: "3"
        title: "The Hahn–Banach Theorems and Conjugate Convex Functions"
        zhTitle: "Hahn–Banach 定理与共轭凸函数"
        sections: 6
        startPage: 61
      - no: "4"
        title: "Banach Space Operator Theorems"
        zhTitle: "Banach 空间算子定理"
        sections: 9
        startPage: 118
      - no: "5"
        title: "Weak Topologies and Reflexivity"
        zhTitle: "弱拓扑与自反性"
        sections: 9
        startPage: 173
      - no: "6"
        title: "Lᵖ Spaces"
        zhTitle: "Lᵖ 空间"
        sections: 7
        startPage: 233
      - no: "7"
        title: "Hilbert Spaces"
        zhTitle: "Hilbert 空间"
        sections: 6
        startPage: 300
      - no: "8"
        title: "Compact Operators and Spectral Decomposition"
        zhTitle: "紧算子与谱分解"
        sections: 6
        startPage: 347
      - no: "9"
        title: "The Hille–Yosida Theorem"
        zhTitle: "Hille–Yosida 定理"
        sections: 5
        startPage: 398
      - no: "10"
        title: "One-Dimensional Sobolev Spaces and Boundary Value Problems"
        zhTitle: "一维 Sobolev 空间与边值问题"
        sections: 9
        startPage: 424
      - no: "11"
        title: "Selected Problems in Functional Analysis"
        zhTitle: "泛函分析选讲"
        sections: 4
        startPage: 506
references:
  - "A. Bressan, Lecture Notes on Functional Analysis: With Applications to Linear Partial Differential Equations (GSM 143, AMS)"
  - "H. Brezis, Functional Analysis, Sobolev Spaces and Partial Differential Equations (Springer, 2011)"
  - "G. B. Folland, Real Analysis: Modern Techniques and Their Applications (2nd ed.)"
  - "J. B. Conway, A Course in Functional Analysis (2nd ed.)"
---
