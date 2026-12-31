---
order: 1
title: 梯度、散度与旋度 · 从几何到公式
kind: manim
version: v1.0.0
date: "2026-12-21"
tags: [Manim, Python, 向量微积分, 可视化]
summary: 4 分 39 秒 Manim 几何可视化：从方向导数、通量与环量出发，依次讲清梯度、散度、旋度的几何含义，并把三个坐标公式重新推导出来；中文字幕、无配音，可直接课堂放映。
cover: /assets/works/vector-calculus-manim-cover.png
repoUrl: https://github.com/analysis2077/vector-calculus-manim
demoUrl: /assets/works/vector-calculus-manim.mp4
demoLabel: 观看视频（4:39）
highlights:
  - 四段章节：梯度与最速下降（1:12）/ 散度与源汇（1:21）/ 旋度与环量（1:33）/ 对照与小结（0:33）
  - 细柱两端差商给出偏导数，球面通量与圆盘环量把单位法向量、净通量和旋度串起来，最后用径向流与刚体旋转做对照
  - Manim Community 0.22.1 源码（1920×1080 / 30 fps）；附 23 组 4K PNG + SVG 图示和四段单独成片
snippetLang: python
snippet: |
  """进入 src 目录后运行 python -m manim vector_calculus.py GradientLesson"""
  from stage import Lecture
  from gradient import gradient

  class GradientLesson(Lecture):
      length=72
      diagram=staticmethod(gradient)

  from divergence import divergence
  class DivergenceLesson(Lecture):
      length=81
      diagram=staticmethod(divergence)

  from curl import curl
  class CurlLesson(Lecture):
      length=93
      diagram=staticmethod(curl)

  from review import review
  class ComparisonLesson(Lecture):
      length=33
      diagram=staticmethod(review)
---
