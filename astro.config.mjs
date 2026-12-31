import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  // GitHub Pages 用户站点（仓库名 analysis2077.github.io）
  site: 'https://analysis2077.github.io',
  trailingSlash: 'ignore',
  // 旧「复分析」条目改名为「高级复分析」后保留原链接
  redirects: {
    '/notes/complex-analysis/': '/notes/advanced-complex-analysis/',
  },
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [[rehypeKatex, { throwOnError: false }]],
  },
});
