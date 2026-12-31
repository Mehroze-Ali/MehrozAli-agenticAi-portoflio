export type Certificate = { name: string; by: string; when: string; link?: string; embed?: string };

/** Always visible, as in the design. */
export const certificates: Certificate[] = [
  { name: "AI Fluency for Small Businesses", by: "Anthropic and PayPal", when: "Aug 2026" },
  { name: "AI Fluency: Framework & Foundations", by: "Anthropic", when: "Aug 2026" },
  { name: "Introduction to Subagents", by: "Anthropic", when: "Jul 2026" },
  { name: "Introduction to Agent Skills", by: "Anthropic", when: "Jul 2026" },
  { name: "Claude 101", by: "Anthropic", when: "Jun 2026" },
  { name: "Intro to Deep Learning", by: "Kaggle", when: "May 2026", link: "https://www.kaggle.com/learn/certification/mehrozali003/intro-to-deep-learning" },
  { name: "Dart Mastery", by: "Udemy", when: "Aug 2025" },
  { name: "Technology Job Simulation", by: "Deloitte Australia", when: "Jul 2025" },
];

/** Shown in the drawer, before the ones above. embed: only for sites that allow their page inside another. */
export const moreCertificates: Certificate[] = [
  { name: "Building with the Claude API", by: "Anthropic", when: "Sep 2026", link: "https://verify.skilljar.com/c/x38qen45hd9o" },
  { name: "Model Context Protocol: Advanced Topics", by: "Anthropic", when: "Sep 2026", link: "https://verify.skilljar.com/c/w9bnbrygk5tv" },
  { name: "Claude Platform 101", by: "Anthropic", when: "Sep 2026", link: "https://verify.skilljar.com/c/jzwqvdu8qig9" },
  { name: "Claude Code in Action", by: "Anthropic", when: "Sep 2026", link: "https://verify.skilljar.com/c/xoi6w4paekuh" },
  { name: "Claude Code 101", by: "Anthropic", when: "Sep 2026", link: "https://verify.skilljar.com/c/gpvjibepts52" },
  { name: "AI Fluency for Builders", by: "Anthropic", when: "Sep 2026", link: "https://verify.skilljar.com/c/322x7w6e6zxz" },
  { name: "AI Fluency for nonprofits", by: "Anthropic", when: "Sep 2026", link: "https://verify.skilljar.com/c/s8ezyutrcgtx" },
  { name: "Teaching AI Fluency", by: "Anthropic", when: "Sep 2026", link: "https://verify.skilljar.com/c/wd3qjojsmgxv" },
  { name: "AI Fluency for educators", by: "Anthropic", when: "Sep 2026", link: "https://verify.skilljar.com/c/mx2hgjwomufz" },
  { name: "AI Fluency for students", by: "Anthropic", when: "Sep 2026", link: "https://verify.skilljar.com/c/xwe44hn94dnb" },
  { name: "AI Capabilities and Limitations", by: "Anthropic", when: "Sep 2026", link: "https://verify.skilljar.com/c/5was8weouzri" },
  { name: "Introduction to Claude Cowork", by: "Anthropic", when: "Sep 2026", link: "https://verify.skilljar.com/c/ieyxrxx5xaw9" },
  { name: "Introduction to Model Context Protocol", by: "Anthropic", when: "Aug 2026", link: "https://verify.skilljar.com/c/3okd3c4zx6sf" },
  { name: "Fundamentals of Machine Learning and Artificial Intelligence", by: "AWS Training & Certification", when: "Jul 2026", link: "https://drive.google.com/file/d/1jb2jeNy0_XsGtga7xJCL2VM4hwstlTAH/view", embed: "https://drive.google.com/file/d/1jb2jeNy0_XsGtga7xJCL2VM4hwstlTAH/preview" },
];
