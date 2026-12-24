---
title: 'Cutting page load time by 35% by fixing the shared components'
description: How fixing slow pages where they were built, in the components every product shared, made all of them faster at once.
pubDate: 2026-12-23
tags: [Frontend, Performance, React]
draft: true
---

## Before publishing

This is an outline built only from facts already confirmed for the XpressPayments case study. It follows the structure in `docs/post-template.mdx`. To finish it:

- Write the intro and the lessons in your own voice.
- Keep it general: no provider names and no numbers beyond the 35%.
- If you still have them, add before-and-after Lighthouse screenshots with anything internal removed.
- Optionally add a short before-and-after code example of one fix, such as lazy-loading a route.

## The problem

- Pages across XpressPayments' payment products loaded slowly.

## Measure first

- The causes were found with Lighthouse and the Network and Performance panels in Chrome DevTools.

## Fix it where it lives

- The pages were built from UI components shared between the apps in one repository, so a fix there sped up every product.

## What changed

- Code splitting: routes and heavy components load only when they're needed.
- Lighter dependencies: heavy libraries replaced or trimmed, with unused code tree-shaken.
- Fewer re-renders: shared components memoised, and props and state that caused needless re-renders fixed.
- Smaller assets: lighter images, icons and fonts, with static files cached.

## The trade-offs

- Every product used the shared components, so each change needed extra testing and review.
- Code splitting meant adding loading states for the parts that now load on demand.

## The result

- An average 35% reduction in page load time across key pages of all three products, measured with Lighthouse and DevTools before and after.

## What I learned

- Yours to write.
