import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 1. 学校笔记（按培养阶段：本科阶段 / 研究生阶段）
const schoolNotes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/school-notes' }),
  schema: z.object({
    code: z.string(), // 课程编号，如 MATH-101 / GRAD-501
    title: z.string(),
    enTitle: z.string().default(''),
    stage: z.enum(['undergrad', 'grad']), // 本科阶段 | 研究生阶段
    term: z.string(), // 学期，如 2024 秋 / 2026 春
    instructor: z.string().default(''),
    textbook: z.string().default(''),
    tags: z.array(z.string()).default([]),
    status: z.enum(['done', 'wip']),
    date: z.string(),
    pages: z.number(),
    size: z.string().default('—'),
    pdf: z.string().default('/assets/pdf/placeholder.pdf'),
    summary: z.string(),
    lead: z.string().default(''),
    isNew: z.boolean().default(false),
    featured: z.boolean().default(false),
    toc: z
      .array(
        z.object({
          title: z.string(),
          page: z.number(),
          desc: z.string().default(''),
          thm: z.string().default(''),
          formula: z.string().default(''),
        }),
      )
      .default([]),
    exams: z
      .array(
        z.object({
          term: z.string(),
          scope: z.string(),
          page: z.number(),
          note: z.string().default(''),
        }),
      )
      .default([]),
  }),
});

// 2. 个人笔记（按学科卡片组织，支持单科 1000+ 页分卷 PDF + 完整合订本 + 外部 Releases 直链）
const personalNotes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/personal-notes' }),
  schema: z.object({
    order: z.number().default(99), // 学科卡片排序（6 科可扩展至 15+ 科）
    abbr: z.string(), // 学科简称徽章，如 MA / ODE / CA / BPDE / MI / FA
    title: z.string(), // 中文学科名，如 数学分析
    enTitle: z.string(), // 英文学科名，如 Mathematical Analysis
    branch: z.enum(['分析与方程', '代数与几何', '拓扑与概率', '其他专题']).default('分析与方程'),
    status: z.enum(['done', 'wip']),
    totalPages: z.number(), // 累计页数（支持 1000+ 页展示）
    plannedPages: z.string().default(''), // 预计总篇幅，如 约 1200 页
    date: z.string(),
    tags: z.array(z.string()).default([]),
    summary: z.string(),
    lead: z.string().default(''),
    cover: z.string().default('/assets/scene-bluesky-117592618.jpg'),
    fullPdf: z.string().default('/assets/pdf/placeholder.pdf'), // 完整合订本直链（可填 GitHub Releases / R2）
    fullSize: z.string().default('—'),
    version: z.string().default('v1.0'),
    featured: z.boolean().default(false),
    volumes: z
      .array(
        z.object({
          vol: z.string(), // 如 Vol. I / 第一卷
          title: z.string(),
          chapters: z.string().default(''),
          pages: z.number(),
          size: z.string().default('—'),
          status: z.enum(['done', 'wip']).default('done'),
          pdf: z.string().default('/assets/pdf/placeholder.pdf'),
          desc: z.string().default(''),
          highlightThm: z.string().default(''),
          formula: z.string().default(''),
        }),
      )
      .default([]),
    references: z.array(z.string()).default([]),
  }),
});

// 3. 讨论班（列表卡片 -> 完整讨论班专题页 + 日程报告表）
const seminars = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/seminars' }),
  schema: z.object({
    code: z.string(), // 如 SEM-2026-01
    title: z.string(),
    enTitle: z.string().default(''),
    status: z.enum(['ongoing', 'archived']), // 进行中 | 已结课
    term: z.string(), // 如 2026 春季
    scheduleNote: z.string().default(''), // 如 每周五 19:00 · 线上/教室
    organizer: z.string().default('站主与同好'),
    tags: z.array(z.string()).default([]),
    summary: z.string(), // 讨论班卡片简介
    lead: z.string().default(''), // 详情页导语
    date: z.string(),
    cover: z.string().default('/assets/scene-classroom-94743945.jpg'),
    bundlePdf: z.string().default(''), // 汇总讲义 PDF（可选）
    bundlePages: z.number().default(0),
    prerequisites: z.array(z.string()).default([]),
    references: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    sessions: z
      .array(
        z.object({
          no: z.string(), // 如 第 01 讲
          date: z.string(),
          topic: z.string(),
          speaker: z.string().default('站主'),
          pdf: z.string().default(''),
          note: z.string().default(''),
        }),
      )
      .default([]),
  }),
});

// 4. 个人随笔（三大板块：① 数学史与人物 ② 概念科普 ③ 理论专题）
const essays = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/essays' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().default(''),
    category: z.enum(['history', 'expository', 'theory']), // 数学史与人物 | 概念科普 | 理论专题
    date: z.string(),
    readTime: z.string().default('8 分钟'),
    tags: z.array(z.string()).default([]),
    summary: z.string(),
    isNew: z.boolean().default(false),
    featured: z.boolean().default(false),
  }),
});

// 5. 作品与代码库（LaTeX 模板）
const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: z.object({
    order: z.number().default(99), // 手动排序，数字越小越靠前
    title: z.string(),
    kind: z.enum(['latex']), // LaTeX 模板
    version: z.string().default('v1.0'),
    date: z.string(),
    tags: z.array(z.string()).default([]),
    summary: z.string(),
    cover: z.string().default('/assets/scene-twilight-147986337.jpg'),
    repoUrl: z.string().default('https://github.com/'),
    demoUrl: z.string().default(''), // 示例 PDF 等外部预览链接
    demoLabel: z.string().default('在线预览'),
    highlights: z.array(z.string()).default([]),
    snippetLang: z.string().default('tex'),
    snippet: z.string().default(''), // 核心代码片段（网页内可直接展开与复制）
  }),
});

// 6. 更新日志
const changelog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/changelog' }),
  schema: z.object({
    date: z.string(),
    text: z.string(),
    status: z.enum(['done', 'wip', 'new']),
  }),
});

export const collections = {
  schoolNotes,
  personalNotes,
  seminars,
  essays,
  works,
  changelog,
};
