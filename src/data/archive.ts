import { COMBINED_NOTES } from './notes';

// 个人档案规模快照（用于个人介绍等摘要展示）
// 七部独立教材合计 4,080 页；《The Unfinished Way》合订本 4,102 页。
export const ARCHIVE_SUMMARY = {
  personalNotes: {
    coreSubjects: COMBINED_NOTES.volumes,
    standalonePages: COMBINED_NOTES.standalonePages,
    combinedTitle: COMBINED_NOTES.title,
    combinedPages: COMBINED_NOTES.pages,
  },
} as const;
