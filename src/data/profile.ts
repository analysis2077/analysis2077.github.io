// 站主公开资料：个人介绍页与全站外链共用这一份，改资料只改这里
export const PROFILE = {
  name: '陈亮羽',
  handle: 'Analysis2077',
  tagline: '分析与偏微分方程方向的数学研究生，目前在慕尼黑工业大学就读数学硕士。',
  bio: '从西交利物浦大学的应用数学，到慕尼黑工业大学的数学硕士，我目前正在分析与偏微分方程的方向上不断探索。我的关注点涵盖偏微分方程、调和分析、泛函分析与数值计算。我喜欢在理论与计算之间寻找联系，日常也会在 B 站分享数学学习心得，希望能在这里记录我的学术成长。',
  motto: '我会尽我所能一直走下去，走到一切的尽头。',
  avatar: '/assets/avatar.jpg',
  email: 'Liangyu.Chen.math@outlook.com',
  github: 'https://github.com/analysis2077',
  bilibili: 'https://space.bilibili.com/1684869489',
  interests: ['偏微分方程', '调和分析', '泛函分析', '数值计算'],
  education: [
    {
      label: '目前阶段',
      period: '2026.10 – 至今',
      school: '慕尼黑工业大学',
      degree: 'MSc Mathematics',
      en: 'Technical University of Munich (TUM)',
    },
    {
      label: '本科阶段',
      period: '2022.09 – 2026.07',
      school: '西交利物浦大学',
      degree: 'BSc Applied Mathematics',
      en: "Xi'an Jiaotong-Liverpool University (XJTLU)",
    },
  ],
} as const;
