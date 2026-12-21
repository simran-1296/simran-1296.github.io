---
title: Relay
tagline: Agentic Project Management Platform
context: MSc Dissertation Project, University of Glasgow
dissertation_title: "Relay: An Agentic Project-management Tracker built using Dogfooding"
date: September 2026
order: 1
group: Projects
colour: "#5E6AD2"
logo: ./relay/logo.svg
grade: "A4 (Excellent)"
learned: [] # Simran to add 3-5 things she learned building Relay
stack:
  - TypeScript
  - Node.js
  - React
  - TanStack Start
  - PostgreSQL
  - Anthropic API (Claude Sonnet and Haiku)
  - Octokit (GitHub API)
  - Docker
  - Zod
  - Tailwind
  - Vitest and Testing Library
links:
  - label: Live demo
    url: https://relay-xzhj.onrender.com
  - label: Video demo
    url: https://screen.studio/share/nxqt0zpo
  - label: Code
    url: https://github.com/simran-1296/relay
  - label: Dissertation (PDF)
    url: # Simran to add the Google Drive link
images:
  - src: ./relay/relay-ui-1.png
    alt: Relay's board, with tickets assigned to human and agent teammates
  - src: ./relay/relay-ui-2.png
    alt: A ticket an agent worked on, with its comment, run status and pull request
  - src: ./relay/relay-ui-3.png
    alt: An agent run, with its append-only log of every turn and tool call
  - src: ./relay/relay-ui-4.png
    alt: The agents list, with each agent's model, status and last run
  - src: ./relay/relay-architecture.png
    alt: Relay's system architecture diagram
  - src: ./relay/relay-agent-loop.png
    alt: Diagram of the agent turn loop
  - src: ./relay/relay-evaluation-pipeline.png
    alt: Diagram of the evaluation pipeline
---

## What it is

Relay is a project-management application built for this study in which Claude Sonnet and Haiku agents have their own identities, can be assigned tickets, appear alongside human users, and post comments under their own names. When assigned a ticket, an agent works in a sandboxed clone of the connected GitHub repository and opens a pull request for a human review.

Relay is inspired by Linear.

## What I built

- Built, tested and deployed a full-stack project tracker (TypeScript, Node.js, React, PostgreSQL) where Claude Sonnet and Haiku agents, given a ticket, write code in a no-network Docker clone of the repository and open GitHub pull requests for human review.
- Engineered the agent loop on the Anthropic API using tool calling, orchestrated runs through a PostgreSQL job queue, and built in guardrails (turn and token limits), human review before merge, and observability (an append-only log of every agent action).
- Added worker heartbeats and run cancellation, so a stuck or crashed run fails cleanly instead of hanging.
- Protected quality and reliability with 105 automated tests and a type-check, lint and test gate on 25 agent pull requests.
- Evaluated four set-ups (single agent, writer plus reviewer, two agents in parallel on different tickets, Haiku in place of Sonnet) over 32 runs on 15 tickets, with expected outcomes set in advance and failures labelled (MAST taxonomy) by hand and with a blind LLM-as-a-judge: 11 tickets got mergeable code, but run status was a poor guide to quality.
- Diagnosed and fixed a token budget that re-counted the conversation every turn, cutting runs short (102k counted, not 13k).

## How I evaluated it

Relay was evaluated by using it to manage and develop its own repository. 15 tasks from the Relay backlog were used as the evaluation corpus, 2 batches were run. The agents were run under four conditions: a single Sonnet agent, a Sonnet writer followed by a reviewer, two Sonnet agents working concurrently on different tickets, and a smaller set of tickets repeated using Haiku. The expected files and outcomes for each ticket were recorded before the runs began. The resulting runs were coded using the MAST taxonomy of multi-agent failures, together with five additional coordination modes defined specifically for Relay's architecture. The results showed that the final run status did not always describe the quality of the resulting work.

Agents opened 25 pull requests against the evaluation corpus. Eleven were ultimately merged into main.

## What worked and what did not

Several decisions made during development helped the evaluation.

- Building the tracker before relying on it to generate evaluation work was useful because it created realistic tickets for the agents to work on.
- Recording predictions before the runs also worked well. When a prediction turned out to be wrong, it could be reported as part of the result.
- Freezing the configuration and keeping a record of it exposed the caching difference between Sonnet and Haiku.

Some parts of the process did not work as intended.

- The original cost model was wrong because it was based on earlier development runs using a smaller codebase and smaller tickets.
- The instruction not to write tests was also introduced after three runs so the later runs used those marginally different instructions.
- The reviewer briefing was inconsistent with the writer briefing. This was not noticed until the evaluation had finished, and it affected what could reasonably be concluded from the reviewer condition.

## Future exploration

The next change would be to display run cost in the interface. This would make the cost of running agents visible during normal use and would also help understand why some tickets are more expensive.

A larger experiment could investigate what happens with more than two agents, whether coordination failures worsen with agent count.

A second repository would address the main limitation of the evaluation. Using an external codebase would reduce the circularity created by developing and evaluating Relay on its own repository.

## About the live demo

The tracker is deployed with the study's data in it at https://relay-xzhj.onrender.com/. Agent runs can be started there, but not in the way the study ran them. The hosting platform, Render, does not provide a Docker daemon, so the deployed version runs the agent in a temporary directory rather than a container.
