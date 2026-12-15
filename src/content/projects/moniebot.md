---
title: Moniebot & Moniedesk
summary: An LLM support assistant and the real-time platform behind it. Moniebot answers customers first; Moniedesk gives support agents one place to resolve and escalate everything else.
company: Moniepoint Group
role: Frontend Engineer, AI Customer Support Platform
period: Jan 2025 – Nov 2026
order: 1
tags: [LLM, RAG, Prompt engineering, Intent routing, Streaming UI, Real-time chat, Chat SDK]
metrics:
  - value: 30%
    label: Faster average response time
  - value: Up to 40%
    label: Of inquiries resolved before reaching an agent
---

## Overview

Support at a fintech has two jobs that pull against each other: answer customers quickly, and get the hard cases to a person who can fix them. On Moniepoint's AI Customer Support Platform I built both halves: **Moniebot**, the AI first line of support, and **Moniedesk**, the real-time platform support agents work from.

<!-- Add a screenshot of the chat UI here (blur any customer data), e.g. ![Moniebot chat](../../assets/projects/moniebot-chat.png) -->

## What I built

### The LLM layer behind Moniebot

- **Retrieval-augmented generation (RAG)** over the support knowledge base, so answers are grounded in Moniepoint's own help content.
- **Prompt design and intent routing**, so each inquiry goes down the right path.
- **Streaming responses**, so customers see the answer as it's generated instead of waiting on a spinner.
- **Handoff to human agents** when an issue needs a person.

### Moniedesk

A real-time, self-service customer support chat platform that lets support agents resolve and escalate customer issues from one place.

### Ticket Manager

Organises tickets escalated by support agents so complaints are triaged and resolved faster.

### Reusable AI skills for other teams

I created reusable AI skills that let other Moniepoint product teams integrate the Moniedesk chat SDK and tailor the bot to their own domain, without starting from scratch.

## Impact

- **30%** reduction in average response time.
- **Up to 40%** of inquiries resolved by Moniebot before they reached an agent.
- Other product teams can adopt the chat SDK and customise the bot for their own domain.

<!--
Ideas to strengthen this page:
- A simple architecture diagram: knowledge base → retrieval → LLM → intent router → agent handoff.
- One hard technical problem you solved (e.g. streaming over the chat transport, keeping answers grounded, deciding when to hand off).
- Check with Moniepoint what you're allowed to share publicly before adding internal details.
-->
