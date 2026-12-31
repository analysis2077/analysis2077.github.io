---
order: 2
title: BlueArchiveMathArticle · 八主题数学讲义与习题课模板
kind: latex
version: v1.0.0
date: "2026-12-28"
tags: [LaTeX, XeLaTeX, 讲义, 习题课]
summary: A4 单面数学讲义模板：八套学院主题共用题头花纹、色板与档案卡，每套随附 1 页中文与 2 页英文样张；另带独立 serika.cls 习题课工程，覆盖随堂题、习题课与 MTH117 复习稿的讲解版和练习版。
cover: /assets/works/ba-template-article-serika-cover.png
repoUrl: https://github.com/analysis2077/blue-archive-math-template/tree/main/Article
demoUrl: /assets/pdf/ba-template-article-preview.pdf
demoLabel: 预览讲义总览
highlights:
  - ba-article 文档类：A4 单面 11 pt 排版，题头花纹、人物档案与色板随主题自动切换
  - 8 套主题各含中英文样张；lang=zh 切换中文标签，solutions=false 一键隐藏解答
  - 独立 Serika 习题课工程含随堂题、习题课与 MTH117 复习稿，讲解版 / 练习版成对提供
snippetLang: tex
snippet: |
  \documentclass[theme=serika,lang=zh,solutions=true]{ba-article}

  \BASetup{
    course  = {Real Analysis},
    lecture = {Lecture 04},
    title   = {Uniform Convergence},
    author  = {Analysis2077}
  }

  \begin{document}
  \maketitle
  \section{One index for every point}
  \begin{theorem}[一致收敛的极限]
    若 $f_n \to f$ 一致收敛且每个 $f_n$ 连续，则 $f$ 也连续。
  \end{theorem}
  \end{document}
---
