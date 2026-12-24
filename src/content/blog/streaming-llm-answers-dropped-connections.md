---
title: 'Streaming LLM answers that survive a dropped connection'
description: Rendering a model's answer as it streams over Socket.IO, keeping it safe, and recovering cleanly when the connection drops mid-answer.
pubDate: 2026-12-23
tags: [AI, LLM, Frontend]
draft: true
---

## Before publishing

This is an outline built only from facts already confirmed for the Moniebot case study. To finish it:

- Write the intro and the lessons in your own voice.
- You weren't sure what Moniepoint allows you to share, so keep it general: no internal service names, team names or numbers beyond the 30% and about 40%.
- Optionally add a simplified code sketch (for example, swapping a partial message for the full one by ID).

## One connection for the whole conversation

- One Socket.IO connection carries Moniebot's streamed answer and, after a handoff, the live chat with a human agent.
- The customer sees the agent join in the same thread, with the bot conversation still above.

## Making waiting feel shorter

- A visible state while the bot is working, before the first token arrives.
- The answer renders as formatted markdown while it streams.
- Auto-scroll follows the answer, but stops if the customer scrolls up to read.

## Model output is untrusted input

- The markdown is parsed with marked and sanitised with DOMPurify before it reaches the page.

## When the connection drops mid-answer

- After a reconnect, the client fetches the completed message and replaces the partial one.
- Message IDs make sure it replaces rather than duplicates.
- Socket.IO acknowledgements confirm the server received each message the customer sends.

## Why replace instead of resume

- The stored message is the source of truth, so the server doesn't track how far each client got.
- The backend didn't support resuming a stream, so it was also the practical option.
