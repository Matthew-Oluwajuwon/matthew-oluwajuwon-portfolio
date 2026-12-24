---
title: 'Shipping a React SDK other teams can rely on'
description: What it takes for other product teams to install your chat component, adapt it to their product and upgrade it without breaking anything.
pubDate: 2026-12-23
tags: [Frontend, React, Developer experience]
draft: true
---

## Before publishing

This is an outline built only from facts already confirmed for the Moniebot case study. It follows the structure in `docs/post-template.mdx`. To finish it:

- Write the intro and the lessons in your own voice.
- Keep it general (no internal names, and no count of teams that adopted it).
- Add an example of a props and callbacks interface, simplified and with nothing internal.
- Add what the package approach cost you to the trade-off section.

## The problem

- Other Moniepoint products install the chat as a versioned React npm package.
- A breaking change in it would break someone else's product.

## Upgrades that don't surprise anyone

- Semantic versioning: breaking changes only in major versions, so teams pin a version and upgrade when they're ready.
- A changelog for every release, saying what changed and how to upgrade.
- Tests run before every release.

## Adapting it without forking it

- Configuration and theming through props, including the domain the bot serves.
- Callbacks for events such as a handoff, so the host app can react.

## Making adoption easy

- Coding-agent skills that walk an agent through adding the SDK to a product: installing and wiring it up, configuring and theming it, setting the bot's domain, and hooking up the events and handoff.

## The trade-off: a package rather than copies

- Each product upgrades on its own terms, instead of every change landing on every team at once.

## The result

- Yours to write. Keep it general: no count of teams that adopted it.

## What I learned

- Yours to write.
