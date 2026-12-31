---
order: 2
title: 偏微分方程动画 · 从波动到激波
kind: manim
version: v1.0.0
date: "2026-12-31"
tags: [Manim, Python, 偏微分方程, 可视化]
summary: 10 分 48 秒的本科偏微分方程 Manim 动画（11 讲）：从最速降线出发，依次演示一维波与边界反射、二维与三维波、Duhamel 原理、一维与高维热方程、Laplace 方程的镜像法、特征线法、Monge 锥与 Burgers 激波；画面内中文讲解、无配音，可直接课堂放映。
cover: /assets/works/visual-pde-cover.png
repoUrl: https://github.com/analysis2077/visual-pde
demoUrl: /assets/works/visual-pde.mp4
demoLabel: 观看合集（10:48）
highlights:
  - 11 讲 · 10 分 48 秒：序章 最速降线，波动与传播（01–04），扩散与平衡（05–07），特征线与非线性（08–10）
  - 奇偶延拓逐点叠加、Poisson 加权圆盘与 Kirchhoff 球面平均、热核峰高随维度递减、镜像法张角、Monge 双锥与 Burgers 稀疏扇
  - 源码按 scenes / models / visuals / tests 分层，附 10 个单元测试与 tools/series.py（渲染、验片、章节合并）
  - Manim Community 0.22.1 · Python 3.14 · Cairo（1920×1080 / 30 fps）；另含离线分讲播放页 index.html + catalog.js
snippetLang: python
snippet: |
  # models/wave_dimensions.py —— 03 二维与三维波动方程的原点响应
  import numpy as np

  # r = t sqrt(1-s²) 消去二维权函数在外圆周上的根式奇性。
  # s 域上被积函数为分段六次多项式，截掉 b=0 的部分后四点 Gauss 公式即准确。
  _NODES, _WEIGHTS = np.polynomial.legendre.leggauss(4)


  def initial_speed(r):
      """径向初速度 b(r)，在单位圆盘或单位球外为零。"""
      return np.maximum(1 - np.asarray(r, dtype=float)**2, 0.)**3


  def center_2d(t):
      """原点二维响应，支持标量与数组时间。"""
      t = np.asarray(t, dtype=float)
      if np.any(t < 0):
          raise ValueError("时间应非负")
      lo = np.sqrt(1 - 1/np.maximum(t, 1.)**2)
      s = lo[..., None] + (1-lo[..., None])*(_NODES+1)/2
      integrand = initial_speed(t[..., None] * np.sqrt(1 - s*s))
      return t*(1-lo)*np.sum(_WEIGHTS*integrand, axis=-1)/2


  def center_3d(t):
      """三维球面上初速度恒为 b(t)，乘上 t 即得中心位移。"""
      t = np.asarray(t, dtype=float)
      if np.any(t < 0):
          raise ValueError("时间应非负")
      return t*initial_speed(t)
---
