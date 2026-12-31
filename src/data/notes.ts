// 《The Unfinished Way》七卷合订本（PDF 由 GitHub Releases 托管）
// 发布页：https://github.com/analysis2077/analysis-and-differential-equations-notes/releases/tag/v1.3.0
const NOTES_RELEASE = 'https://github.com/analysis2077/analysis-and-differential-equations-notes/releases/download/v1.3.0';

export const COMBINED_NOTES = {
  title: 'The Unfinished Way',
  subtitle: 'Analysis and Differential Equations',
  pages: 4102,
  standalonePages: 4080,
  volumes: 7,
  chapters: 72,
  sections: 416,
  version: 'v1.3.0',
  date: '2026-12-28',
  banner: '/assets/notes/unfinished-way-banner.jpg',
  pdf: `${NOTES_RELEASE}/The-Unfinished-Way.pdf`,
  source: 'https://github.com/analysis2077/analysis-and-differential-equations-notes',
  release: 'https://github.com/analysis2077/analysis-and-differential-equations-notes/releases/tag/v1.3.0',
} as const;
