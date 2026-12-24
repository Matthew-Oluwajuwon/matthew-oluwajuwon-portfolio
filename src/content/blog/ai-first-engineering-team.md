---
title: 'Running an AI-first engineering team: skills, hooks and quality gates'
description: How a team of five used Claude Code, Codex and Copilot, with skills, hooks, project rules and quality gates, to ship a full platform.
pubDate: 2026-12-14
updatedDate: 2026-12-23
tags: [AI, Engineering leadership, Claude Code]
draft: false
---

I'm Head of Engineering, on contract, at **Eventflutter**, an events marketplace where people buy tickets, and hosts hire vendors and book venues with escrow-protected payments. I lead a team of five engineers, building **seven React and TypeScript apps, a Next.js website and a backend**.

The way the team works comes down to two decisions: build the workflow around AI coding tools, and put quality gates on every pull request so that speed never comes at the cost of trust in the code.

## The setup

The platform serves several different audiences: **seven React and TypeScript apps** and a **Next.js website**. They live in a single **Nx monorepo** and share a UI library, an API client, types and utilities. The backend has its own repository: **NestJS on Fastify**, with **MongoDB**, **Redis** and **RabbitMQ**, chat over **Socket.IO**, **JWT** authentication with Google and Apple sign-in and two-factor authentication, plus QR ticketing, PDF generation and push notifications.

That's a lot of surface area for five people. Keeping the apps in one repository with one set of conventions made it manageable, for the team and for the tools working alongside it.

## What "AI-first" means in practice

"AI-first" doesn't mean people paste prompts into a chat window when they get stuck. It means AI tools are part of how the team works by default, and the setup is treated as seriously as the code.

Our main tool is **Claude Code**, configured with three kinds of building blocks:

- **Custom skills**: reusable instructions for the kinds of tasks the team does again and again, so nobody has to re-explain them in every prompt.
- **Hooks**: commands that run automatically at set points in the agent's workflow.
- **Project rules**: the conventions the agent follows in this codebase, written down once.

**OpenAI Codex** and **GitHub Copilot** sit in the same workflow alongside it.

The leverage is in that setup. Every convention you encode once is one you don't have to repeat in every prompt, or catch in every review.

## Eight weeks of migration in one to two

The clearest example of what this makes possible: we had planned eight weeks to move every app to a new design system. With Claude Code, **every app moved in about one to two weeks**.

A migration like that is exactly the kind of work an AI agent is good at when it's set up properly. The change is large, touches a lot of files and follows clear rules. That's slow, error-prone work for a person, and a well-scoped job for an agent that already knows the project's conventions.

The setup came first: a skill describing how the old components map to the new ones, project rules with the new conventions, and hooks that ran lint, type-checks and tests after the agent's edits. The work went in batches, each reviewed in a pull request. Custom components still needed a person, and every screen still had to be checked by eye.

## Quality gates on every pull request

The obvious risk with writing code faster is shipping problems faster. So every pull request on the platform runs through the same quality gates before it can merge:

- **lint and type-checks**
- **Vitest** for unit tests
- **React Testing Library** for component behaviour
- **SonarCloud** for code quality

Before every release, **Playwright** end-to-end tests run against staging, and I approve what goes to production.

The gates apply equally to code written by people and code written with AI tools. The bar doesn't move depending on who, or what, wrote the change. That consistency is what lets the team move quickly without losing trust in what it ships.

## What I'd tell another team lead

1. **Treat your AI setup as part of the codebase.** Skills, hooks and project rules deserve the same care as the code they help write.
2. **Raise the quality bar as speed goes up.** Faster output means more code to check, so automate the checking.
3. **Hold AI-written code to the same standard.** Same tests, same gates, same review.
4. **Start with large, rule-following work.** Migrations and repetitive changes are where AI tools pay off first.
5. **Keep one set of conventions.** One monorepo for the apps and one set of rules make life easier for people and tools alike.

Seven apps, a website and a backend, built by a team of five, is the result. The workflow is what makes it repeatable.
