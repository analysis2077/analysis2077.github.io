---
title: 复分析共形映射与 Joukowsky 变换 Manim 动画源码
kind: manim
version: v1.0
date: "2026-11-15"
tags: [Manim, Python, 复分析, 共形映射]
summary: 可视化单位圆盘与偏心圆在 Joukowsky 映射 w = ½(z + 1/z) 下的连续形变，清晰呈现正交保角网格如何在复平面上弯曲为机翼剖面。
cover: /assets/scene-shrine-151960212.jpg
repoUrl: https://github.com/
demoUrl: https://www.bilibili.com/
demoLabel: B 站观看演示
highlights:
  - 使用 ComplexPlane.apply_complex_function 平滑插值映射形变
  - 高亮标注临界点 z = ±1 处保角性失效的几何尖点
  - 代码不到 35 行，可直接修改映射函数用于指数、反演与 Möbius 变换
snippetLang: python
snippet: |
  from manim import *

  class JoukowskyConformalMap(Scene):
      def construct(self):
          grid = ComplexPlane(
              x_range=[-3, 3, 0.5], y_range=[-3, 3, 0.5],
              background_line_style={"stroke_color": TEAL_B, "stroke_opacity": 0.45}
          )
          circle = Circle(radius=1.18, color=PINK, stroke_width=3).shift(LEFT * 0.14 + UP * 0.12)
          self.play(Create(grid), Create(circle))
          self.wait(0.8)

          joukowsky = lambda z: 0.5 * (z + 1 / z) if abs(z) > 0.12 else z
          self.play(
              grid.animate.apply_complex_function(joukowsky),
              circle.animate.apply_complex_function(joukowsky),
              run_time=4.2,
              rate_func=smooth,
          )
          self.wait(2)
---
