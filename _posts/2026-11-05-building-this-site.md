---
title: 把这片海做进网页里：本站搭建记
date: 2026-11-05 21:00:00 +0800
tags: [开发, 设计]
excerpt: 用 Jekyll、几层波浪和一点玻璃质感，做一个不吵闹的个人网站。
---

学船舶与海洋工程之后，画图、算例和课程笔记越来越多，一直想找个地方把它们收起来。这个网站就是那个地方：没有用任何前端框架，Jekyll 负责把 Markdown 变成页面，剩下的交给 HTML、CSS 和一点点原生 JavaScript。

## 为什么是 Jekyll

- GitHub Pages 原生支持，提交即部署；
- 文章就是 Markdown 文件，写笔记没有负担；
- 不需要 Node 构建链，几年后大概还能跑。

代价是要自己写布局与样式，但这也正是乐趣所在。

## 海洋是怎么来的

视觉上有三样东西：**深色渐变**、**多层波浪**、**上浮的气泡**。

波浪用一个可以无限循环的 SVG 路径，复制成 200% 宽度，再让它缓慢横向移动：

```css
.wave {
  position: absolute;
  bottom: 0;
  width: 200%;
  animation: drift 30s linear infinite;
}

@keyframes drift {
  from { transform: translate3d(0, 0, 0); }
  to   { transform: translate3d(-50%, 0, 0); }
}
```

因为路径的周期正好是视口的一半，移动到 -50% 时画面与起点完全重合，于是看不出接缝。

气泡则是若干个绝对定位的小圆，用不同的延迟与时长向上飘：

```css
.bubbles span {
  animation: rise var(--t) linear var(--d) infinite;
}
```

## 一点小原则

1. 不依赖外链字体与图片，断网也好看；
2. 动画只为氛围服务，`prefers-reduced-motion` 时全部停下；
3. 文字对比度优先，海再好看也不能让人看不清字。

接下来想做的，是把相册换成自己在港口拍的照片，再单独开一个栏目放课程笔记和船体线型练习。
