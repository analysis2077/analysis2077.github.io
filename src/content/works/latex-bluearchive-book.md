---
order: 1
title: BlueArchiveMathBook · 八主题书册与合订本模板
kind: latex
version: v1.0.0
date: "2026-12-28"
tags: [LaTeX, XeLaTeX, 书籍排版, 合订本]
summary: 面向数学课程笔记的 XeLaTeX 书册模板：夏莱、千年、格黑娜、圣三一、山海经、百鬼夜行、阿拜多斯与黑见芹香八套学院主题，既可以复制单个主题独立成书，也能用合订工程把多门课编成一部 48 页样张的八分部合订本。
cover: /assets/works/ba-template-book-cover.jpg
repoUrl: https://github.com/analysis2077/blue-archive-math-template/tree/main/book
demoUrl: /assets/pdf/ba-template-book-preview.pdf
demoLabel: 预览书册总览
highlights:
  - 8 套学院主题共用同一套排版接口，封面、章首页、档案卡与定理盒随主题切换
  - ba-course 单课与 ba-book 合订两套文档类；合订本支持八个分部、总目录 / 分部目录与 48 页样张
  - 内置八款可切换装饰框、阅读指引与芹香主题的调和分析九章示例，附无图版导出脚本
snippetLang: tex
snippet: |
  \documentclass[theme=schale,parttoc=true]{ba-book}

  \BASetup{
    title  = {Mathematical Notes},
    author = {Your Name}
  }

  \begin{document}
  \frontmatter
  \maketitle
  \tableofcontents
  \mainmatter

  \BAPartSetup{theme=serika}
  \part{Serika Module}
  \BAChapterSetup{
    theme=serika, image={\SerikaBand{01}},
    mission={How do partial sums approximate a periodic function?}
  }
  \chapter{Fourier Series on the Circle}
  \end{document}
---
