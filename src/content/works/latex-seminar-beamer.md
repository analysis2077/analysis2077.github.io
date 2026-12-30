---
title: AbydosBeamer · 数学讨论班与学术报告幻灯片模板
kind: latex
version: v1.4
date: "2026-11-12"
tags: [LaTeX, Beamer, 讨论班, 幻灯片]
summary: 专为数学讨论班（Reading Seminar）与组会推导打造的 16:9 极简 Beamer 主题：大留白公式居中、右下角章节进度发丝条与证明高亮步骤块。
cover: /assets/scene-classroom-94743945.jpg
repoUrl: https://github.com/
demoUrl: /assets/pdf/placeholder.pdf
demoLabel: 预览演示 PDF
highlights:
  - 16:9 宽屏大字号公式友好，投影仪后排清晰可读
  - 顶部极简小节导览 + 底部 1px 蔚蓝进度线，零多余边框装饰
  - 内置 \stepproof 逐步推导高亮宏，适合现场讲证明
snippetLang: tex
snippet: |
  \documentclass[aspectratio=169, 11pt]{beamer}
  \usetheme{AbydosMinimal}
  \definecolor{SchaleBlue}{HTML}{0C63C2}
  \setbeamercolor{frametitle}{fg=SchaleBlue}
  \setbeamercolor{structure}{fg=SchaleBlue}

  \begin{frame}{Caccioppoli 局部能量估计}
    \begin{block}{核心引理}
      设 $u \in H^1(B_R)$ 为散度型椭圆方程弱解，对任意 $0 < r < R$：
      \[
        \int_{B_r} |Du|^2\,dx \le \frac{C}{(R - r)^2} \int_{B_R} |u|^2\,dx.
      \]
    \end{block}
  \end{frame}
---
