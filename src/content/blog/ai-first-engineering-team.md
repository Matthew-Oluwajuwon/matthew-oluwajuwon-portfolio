---
title: 'Six apps in seven months: running an AI-first engineering team'
description: How a team of five used Claude Code, Codex and Copilot, with skills, hooks, project rules and quality gates, to ship a full platform.
pubDate: 2026-12-14
tags: [AI, Engineering leadership, Claude Code]
draft: false
---

Since March 2026 I've been Head of Engineering, on contract, at **Eventflutter**, an event ticketing and vendor marketplace platform. I lead a team of five engineers, and in about seven months we shipped **six production apps and a backend**.

That pace came from two decisions made early: build the team's workflow around AI coding tools, and put quality gates on every pull request so that speed never came at the cost of trust in the code.

## The setup

The platform serves several different audiences, so each one gets its own React / Next.js app:

- an **attendee** app
- an **event organiser** app
- a **vendor and venue owner** app
- a **sales agent** app
- a **ticket scanner**
- a **marketing site**

All six live in a single **Nx monorepo** alongside the backend: **NestJS on Fastify**, with **MongoDB**, **Redis** and **RabbitMQ**, real-time updates over **Socket.IO**, **JWT** authentication with Google and Apple sign-in and two-factor authentication, plus QR ticketing, PDF generation and push notifications.

That's a lot of surface area for five people. Keeping everything in one repository with one set of conventions made it manageable, for the team and for the tools working alongside it.

## What "AI-first" means in practice

"AI-first" doesn't mean people paste prompts into a chat window when they get stuck. It means AI tools are part of how the team works by default, and the setup is treated as seriously as the code.

Our main tool is **Claude Code**, configured with three kinds of building blocks:

- **Custom skills**: reusable instructions for the kinds of tasks the team does again and again, so nobody has to re-explain them in every prompt.
- **Hooks**: commands that run automatically at set points in the agent's workflow.
- **Project rules**: the conventions the agent follows in this codebase, written down once.

**OpenAI Codex** and **GitHub Copilot** sit in the same workflow alongside it.

The leverage is in that setup. Every convention you encode once is one you don't have to repeat in every prompt, or catch in every review.

## A design-system migration in days

The clearest example of what this makes possible: we used Claude Code to **migrate an entire application to a new design system in days**.

A migration like that is exactly the kind of work an AI agent is good at when it's set up properly. The change is large, touches a lot of files and follows clear rules. That's slow, error-prone work for a person, and a well-scoped job for an agent that already knows the project's conventions.

## Quality gates on every pull request

The obvious risk with writing code faster is shipping problems faster. So every pull request on the platform runs through the same quality gates:

- **Vitest** for unit tests
- **React Testing Library** for component behaviour
- **Playwright** for end-to-end tests
- **SonarCloud** for code quality

The gates apply equally to code written by people and code written with AI tools. The bar doesn't move depending on who, or what, wrote the change. That consistency is what lets the team move quickly without losing trust in what it ships.

## What I'd tell another team lead

1. **Treat your AI setup as part of the codebase.** Skills, hooks and project rules deserve the same care as the code they help write.
2. **Raise the quality bar as speed goes up.** Faster output means more code to check, so automate the checking.
3. **Hold AI-written code to the same standard.** Same tests, same gates, same review.
4. **Start with large, rule-following work.** Migrations and repetitive changes are where AI tools pay off first.
5. **Keep one set of conventions.** One monorepo and one set of rules make life easier for people and tools alike.

Six apps and a backend in about seven months, with a team of five, is the result. The workflow is what made it repeatable.
