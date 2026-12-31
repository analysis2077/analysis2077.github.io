---
order: 3
title: BlueArchiveMathBeamer · 八主题数学演示模板
kind: latex
version: v1.0.0
date: "2026-12-28"
tags: [LaTeX, Beamer, 幻灯片, 学术报告]
summary: 16:9 数学报告与授课幻灯片模板，八套学院主题沿用书册模板的配色与数学选题；封面、分节页与图示由 TikZ 绘制，正文保持白底，中英文样张各 8 页。
cover: /assets/works/ba-template-beamer-serika-cover.png
repoUrl: https://github.com/analysis2077/blue-archive-math-template/tree/main/beamer
demoUrl: /assets/pdf/ba-template-beamer-preview.pdf
demoLabel: 预览幻灯片总览
highlights:
  - 8 套主题，封面与图解全部用 TikZ 绘制，无需游戏素材；flavor=plain 可关闭封面大图与页标题图案
  - 中英文样张各 8 页，BAExamples 开关切换示例与起稿文件；140 mm 版心、白底公式与证明清晰
  - solutions=false 隐藏解答，handout 选项把分步内容合并为一页；定理、例题与习题共用分节编号
snippetLang: tex
snippet: |
  \documentclass[aspectratio=169,11pt,envcountsect]{beamer}
  \usetheme[lang=zh,flavor=light,solutions=true]{BASchale}

  \BAExamplesfalse

  \BASetup{
    title    = {\BAtext{内积与夹角}{Inner Products and Angles}},
    subtitle = {\BAtext{柯西--施瓦茨不等式}{The Cauchy--Schwarz inequality}},
    author   = {Analysis2077},
    date     = {2026}
  }

  \begin{document}
  \maketitle
  \input{slides/notes}
  \end{document}
---
