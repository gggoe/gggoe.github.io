---
title: '博客重启：用 Astro + Fuwari 和 GitHub Actions 重新出发'
description: '告别 2017 年的旧静态产物，用 Astro + Fuwari 主题与 GitHub Actions 自动部署开启新的记录。'
published: 2026-11-28
tags: ['astro', 'fuwari', 'github', 'blog']
category: '随笔'
draft: false
---

时隔九年，重新拾起 GitHub，把 2017 年建起来的「彼方」博客用 **Astro + Fuwari** 重新搭建了一次。

## 这次升级做了什么？

1. **源码托管到 GitHub**：不再只在本地保存博客源码，所有 Markdown 文章和网站配置都纳入 Git 版本管理，换电脑也能随时接着写。
2. **GitHub Actions 自动构建部署**：每次在本地写完新文章并 `git push` 到 `main` 分支后，GitHub 会自动运行 `pnpm build`（含全站搜索索引）并发布到 `https://gggoe.github.io`。
3. **保留历史笔记与建站计时**：2017 年的 4 篇前端与工具笔记已迁移归档为干净的 Markdown，移除了旧版页面中的个人隐私信息，同时在页脚保留了从 2017 年建站起算的实时运行计时器。

## 以后如何发布新文章？

1. 在项目目录运行 `pnpm new-post 文章文件名`（或在 `src/content/posts/` 下新建 `.md` 文件）。
2. 本地运行 `pnpm dev` 预览排版效果。
3. 执行 `git add .` → `git commit -m "post: xxx"` → `git push`，等待约 1 分钟自动上线。

重新出发，保持记录！
