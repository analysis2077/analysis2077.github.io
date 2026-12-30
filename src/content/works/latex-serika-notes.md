---
title: SerikaNotes · 千页级数学个人笔记 LaTeX 书籍模板
kind: latex
version: v2.3
date: "2026-11-25"
tags: [LaTeX, XeLaTeX, 书籍排版, tcolorbox]
summary: 面向 500–1500 页长卷数学笔记设计的模块化 XeLaTeX 模板：原生支持多卷分册编译、阿拜多斯蓝灰定理盒、自动页码书签与反例编号体系。
cover: /assets/scene-bluesky-117592618.jpg
repoUrl: https://github.com/
demoUrl: /assets/pdf/placeholder.pdf
demoLabel: 预览示例 PDF
highlights:
  - 支持 subfiles / includeonly 按卷独立编译，千页工程单章增量编译 < 3 秒
  - 内置定理 / 引理 / 命题 / 经典反例四档克制学术框（无花哨粗色条）
  - 思源宋体 + Libertinus Math 衬线混排，对齐整站学术档案馆气质
snippetLang: tex
snippet: |
  % SerikaNotes 定理环境核心配置（极细 0.6pt 发丝边框 · 冰蓝浅底）
  \newtcbtheorem[number within=section]{theorem}{定理}{
    enhanced, breakable,
    colback=abydosIce!38!white,
    colframe=abydosAzure!42!white,
    boxrule=0.6pt, arc=3pt,
    fonttitle=\bfseries\sffamily,
    coltitle=abydosNavy,
    colbacktitle=abydosIce!72!white,
    attach boxed title to top left={yshift=-2mm, xshift=4mm},
    boxed title style={boxrule=0.5pt, colframe=abydosAzure!45!white}
  }{thm}
---
