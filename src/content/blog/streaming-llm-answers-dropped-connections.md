---
title: 'Streaming LLM answers that survive a dropped connection'
description: Rendering a model's answer as it streams over Socket.IO, keeping it safe, and recovering cleanly when the connection drops mid-answer.
pubDate: 2026-12-23
tags: [AI, LLM, Frontend]
draft: true
---

## Before publishing

This is an outline built only from facts already confirmed for the Moniebot case study. It follows the structure in `docs/post-template.mdx`. To finish it:

- Write the intro and the lessons in your own voice.
- You weren't sure what Moniepoint allows you to share, so keep it general: no internal service names, team names or numbers beyond the 30% and about 40%.
- Optionally add a diagram of the one connection carrying the bot's answer and, after a handoff, the agent's chat. Show only the client side you built: rename the file to `.mdx` and use `ArchitectureDiagram`, as in the template.
- Optionally add a simplified code sketch (for example, swapping a partial message for the full one by ID).

## The problem

- Moniebot streams its answers, so a customer reads the answer as it's written instead of waiting for all of it.
- That raises three questions for the client: what the customer sees before the first token, how to render a model's markdown safely, and what happens when the connection drops partway through an answer.

## One connection for the whole conversation

- One Socket.IO connection carries Moniebot's streamed answer and, after a handoff, the live chat with a human agent.
- The customer sees the agent join in the same thread, with the bot conversation still above.
- The handoff starts when the customer asks for a person. If no agent is free, they join a queue and the chat shows they're waiting.

## Making waiting feel shorter

- A visible state while the bot is working, before the first token arrives.
- The answer renders as formatted markdown while it streams.
- Auto-scroll follows the answer, but stops if the customer scrolls up to read.

## When the bot fails

- If an answer fails or doesn't arrive in time, the chat shows an error on that answer, with a way to try again and the option to ask for a person.

## Model output is untrusted input

- The markdown is parsed with marked and sanitised with DOMPurify before it reaches the page.

## When the connection drops mid-answer

- After a reconnect, the client fetches the completed message and replaces the partial one.
- Message IDs make sure it replaces rather than duplicates.
- Socket.IO acknowledgements confirm the server received each message the customer sends.

## Why replace instead of resume

- The stored message is the source of truth, so the server doesn't track how far each client got.
- The backend didn't support resuming a stream, so it was also the practical option.

## The result

- Yours to write: what changed for customers.
- The 30% reduction in agents' response time and the about 40% of inquiries resolved are results of Moniebot as a whole, not of the streaming, so don't present them as this post's result.

## What I learned

- Yours to write.
