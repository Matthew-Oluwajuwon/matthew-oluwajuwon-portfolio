---
title: 'Exactly one ticket per payment: making a checkout idempotent'
description: A paid order can be confirmed three ways. How Eventflutter turns every payment into exactly one ticket, and what that costs to run.
pubDate: 2026-12-23
tags: [Backend, Payments, NestJS]
draft: true
---

## Before publishing

This is an outline built only from facts already confirmed for the Eventflutter case study. It follows the structure in `docs/post-template.mdx`. To finish it:

- Write the intro and the lessons in your own voice.
- Add a diagram of the three confirmations reaching the one handler: rename the file to `.mdx` and use `ArchitectureDiagram`, as in the template.
- Add a short, simplified code sketch of the handler (no secrets, no provider names).

## The problem: one payment, three confirmations

- A paid order has to produce a ticket, and only one.
- Confirmation reaches the backend three ways: the provider's webhook, a check when the buyer returns from checkout, and a scheduled reconciliation job.
- That makes the flow resilient to a missed webhook, but the same payment can arrive more than once.

## Four protections in one idempotent handler

- The amount and status are verified with the payment provider before anything is issued.
- A short Redis lock on the payment reference stops two confirmations being processed at the same moment.
- The handler checks whether the payment is already fulfilled and does nothing if it is.
- A unique index in MongoDB on the payment reference rejects a second ticket at the database level.

## Ticket first, extras after

- The ticket is recorded first.
- The PDF, the email and the push notification are separate RabbitMQ jobs, so a failure in one never undoes a purchase.

## The trade-off

- More moving parts to run and monitor: RabbitMQ, Redis locks and a reconciliation job, where a simpler design would rely on the webhook alone.

## The result

- The reconciliation job compares confirmed payments with issued tickets and alerts on any mismatch.
- It hasn't found one since launch: no duplicate or lost tickets.

## What I learned

- Yours to write: what you'd keep, and what you'd do differently next time.
