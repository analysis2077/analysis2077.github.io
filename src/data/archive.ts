// 个人档案规模快照（用于个人介绍等摘要展示）
// 真实笔记仓库为七部独立教材，合计 4,080 页；这里展示合订工程口径（约 4,102 页）。
// 当前 src/content/personal-notes/ 仍是 6 条样例数据；迁移真实七册后请同步本文件。
export const ARCHIVE_SUMMARY = {
  personalNotes: {
    coreSubjects: 7,
    combinedPages: 4102,
  },
} as const;
