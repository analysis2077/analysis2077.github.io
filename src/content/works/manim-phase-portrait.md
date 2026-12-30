---
title: ODE 相平面流线与 Van der Pol 极限环 Manim 可视化
kind: manim
version: v1.2
date: "2026-11-20"
tags: [Manim, Python, ODE, 动力系统, 极限环]
summary: 动态绘制 Van der Pol 振子在不同阻尼参数 μ 下的相空间向量场与流线汇聚过程，直观展示 Poincaré–Bendixson 极限环的吸引盆结构。
cover: /assets/scene-twilight-147986337.jpg
repoUrl: https://github.com/
demoUrl: https://www.bilibili.com/
demoLabel: B 站观看演示
highlights:
  - 基于 Manim Community v0.18，支持 1080p60 透明/深蓝双主题渲染
  - 参数 μ 连续滑动（0.1 → 2.5），实时观测圆形周期轨变形为弛豫振荡
  - 可直接复用至《常微分方程》Vol. III 极限环章节教学配图
snippetLang: python
snippet: |
  from manim import *
  import numpy as np

  class VanDerPolPhasePortrait(Scene):
      def construct(self):
          mu = 1.4
          def field(pos):
              x, y = pos[0], pos[1]
              dx = y
              dy = mu * (1 - x**2) * y - x
              return np.array([dx, dy, 0.0]) * 0.35

          plane = NumberPlane(
              x_range=[-4, 4, 1], y_range=[-4, 4, 1],
              background_line_style={"stroke_color": BLUE_E, "stroke_opacity": 0.35}
          )
          streams = StreamLines(
              field, x_range=[-3.6, 3.6, 0.45], y_range=[-3.6, 3.6, 0.45],
              stroke_width=1.6, max_anchors_per_line=40, color=BLUE_B
          )
          self.add(plane, streams)
          streams.start_animation(warm_up=True, flow_speed=1.2)
          self.wait(6)
---
