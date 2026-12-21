---
title: Event Ticketing & Vendor Marketplace
summary: A full event platform (ticketing, vendors, venues and sales) built as six apps and a NestJS backend by a team of five I lead, using an AI-first engineering workflow.
company: Eventflutter
role: Head of Engineering (contract)
period: Mar 2026 – Present
order: 2
tags: [Next.js, React, Nx monorepo, NestJS, Fastify, MongoDB, Redis, RabbitMQ, Socket.IO, Playwright, Claude Code]
metrics:
  - value: '6'
    label: Production apps plus a backend
  - value: ~7 months
    label: From start to shipped
  - value: '5'
    label: Engineers on the team I lead
---

<!-- Add Eventflutter's live URL as `links: { live: https://... }` in the frontmatter above. A live link makes this case study much stronger. -->

## Overview

At Eventflutter, I lead a team of five engineers building an event ticketing and vendor marketplace platform end to end: every frontend app and the backend that powers them. We shipped 6 production apps and a backend in about 7 months.

## Six apps, one monorepo

Each audience gets its own React / Next.js app, all living in a single Nx monorepo:

- **Attendee app**
- **Event organiser app**
- **Vendor and venue owner app**
- **Sales agent app**
- **Ticket scanner**
- **Marketing site**

## Backend

- **NestJS on Fastify**, with **MongoDB**, **Redis** and **RabbitMQ**
- **Real-time updates** over Socket.IO
- **JWT authentication** with Google and Apple sign-in and two-factor authentication
- **QR ticketing**, **PDF generation** and **push notifications**

## An AI-first engineering workflow

I set up the team's workflow around AI coding tools: **Claude Code** with custom skills, hooks and project rules, plus **OpenAI Codex** and **GitHub Copilot**. As one example, we used Claude Code to migrate an entire application to a new design system in days.

## Quality on every pull request

Every pull request runs through **Vitest**, **React Testing Library**, **Playwright** and **SonarCloud** quality gates.

<!-- Ideas: a screenshot of each app, the monorepo structure, and an example of one of the custom Claude Code skills or hooks you wrote. -->
