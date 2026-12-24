---
title: 'What I learned working on an LLM support assistant that resolved about 40% of inquiries'
description: Streaming, handing off to a human, and a chat SDK other teams could rely on. Notes from building Moniebot's client side at Moniepoint.
pubDate: 2026-12-15
updatedDate: 2026-12-24
tags: [AI, LLM, Frontend]
draft: false
---

Customer support at a fintech has two jobs that pull against each other. It has to answer people quickly, because a question about money rarely feels like it can wait. And it has to get the hard cases to a person who can actually fix them.

At Moniepoint I worked on both halves of that on the AI Customer Support Platform. **Moniebot** was the AI first line of support: an LLM assistant that answers customers before anyone else does. **Moniedesk** was the real-time platform support agents worked from, so they could resolve and escalate issues from one place. With Moniebot answering first, agents' average response time fell by **30%**, and Moniebot resolved about **40%** of inquiries before they reached an agent.

My part was the client side: Moniebot's streaming chat UI, its chat SDK and the flows that hand conversations to human agents, plus the frontend of Moniedesk. Other engineers built the retrieval and routing pipeline behind the bot. These are the ideas that shaped the product, and what I learned building on top of that pipeline.

## The bot is the first line, not the whole team

The most useful decision came before any model or prompt: Moniebot was a _first line_ of support. Its job was to answer what it could, well, and to pass everything else to people quickly and cleanly.

That framing settles a lot of questions. The bot doesn't have to handle every edge case, so it doesn't need to bluff. Success isn't "the bot answered"; it's "the customer got the right answer fast, from whoever was best placed to give it." The 40% figure only means something because the other inquiries still had a good path to a person.

## Grounding answers with RAG

A general-purpose model knows a lot about the world and nothing reliable about your product. In fintech, a confident wrong answer about fees, limits or a failed transfer is worse than no answer at all.

So Moniebot's answers were grounded with **retrieval-augmented generation (RAG)** over the support knowledge base: relevant help content is retrieved first, and the model answers from that rather than from memory.

The side effect is that the knowledge base becomes part of the product. When answers are generated from your help content, the quality of that content sets a ceiling on the quality of the bot. Investing in one improves the other.

## Route before you generate

Not every message should go straight to the model. **Intent routing**, together with careful **prompt design**, decides what happens to each inquiry: which path it goes down, and whether the bot should be answering it at all.

Routing keeps the model doing what it's good at. Questions the knowledge base can answer get answered. Issues that need a person go to one. Deciding early is cheaper and safer than generating an answer and then deciding it shouldn't have been sent.

## Streaming changes how waiting feels

LLM responses take time to generate, and a spinner makes every second feel longer. Moniebot **streams** its responses, so customers see the answer appear as it's generated instead of waiting for the whole thing.

Response time is something people feel, not just something a dashboard measures. Streaming doesn't make the model faster, but it turns dead time into progress the customer can see.

On the client, that took more than appending text. The answer arrives over **Socket.IO** and renders as formatted markdown while it streams. A model's output is untrusted, so it's sanitised with **DOMPurify** before it reaches the page. Connections drop, sometimes mid-answer, so after a reconnect the chat fetches the completed message and replaces the partial one, matched by message ID so nothing appears twice.

## Design the handoff as carefully as the bot

When a customer asks for a person, Moniebot **hands off to a human agent**. This is where a lot of support bots fall down: the customer has explained their problem once, and now has to start again.

We designed against that. The live chat with the agent continues on the same connection, in the same thread, so the customer sees the agent join with the bot conversation still above. The agent sees the full transcript, the customer's details, the topic and an AI summary before replying.

The handoff path is part of the AI product, not an afterthought. On our side it led into Moniedesk, where agents could resolve and escalate issues from one place, and into the **Ticket Manager**, which organised escalated tickets so complaints were triaged and resolved faster. A bot is only as good as what happens after it says "let me get someone for you."

## Build it so the next team doesn't start from scratch

Once the assistant worked for one part of the business, the bigger win was making it easy for others to adopt. The chat ships as a **versioned React package**, so each product upgrades when it's ready, with semantic versioning and a changelog for every release. I also wrote **coding-agent skills** that walk other Moniepoint product teams through integrating the chat SDK and tailoring the bot to their own domain.

The first version of an AI feature is expensive. The second, third and fourth should be much cheaper, and that only happens if you design for reuse from the start.

## Results

- Agents' average response time fell by **30%**, with Moniebot taking simple questions off their queue.
- About **40%** of inquiries resolved by Moniebot before they reached an agent.
- Other product teams could integrate the chat SDK and tailor the bot to their own domain.

## What I'd tell a team building one

1. **Decide what the bot is for.** A first line of support that hands off well beats one that tries to handle everything.
2. **Ground every answer in your own content.** In regulated products especially, retrieval is not optional.
3. **Route before you generate.** Decide what should happen to a message before the model writes anything.
4. **Stream the response.** It's one of the cheapest ways to make an AI product feel fast.
5. **Treat the handoff as part of the product.** The human path matters as much as the automated one.
6. **Build for the next team.** Reusable pieces turn one AI feature into a capability.
