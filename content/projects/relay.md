---
title: Relay
tagline: Agentic AI Platform for Software Development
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

- Designed, built and deployed a full-stack platform using TypeScript, Node.js, React and PostgreSQL, enabling Claude agents to autonomously implement tickets in network-isolated Docker environments and submit GitHub pull requests for human review.
- Engineered the agent harness using the Anthropic API and tool calling, orchestrating agent execution through a PostgreSQL job queue. Implemented guardrails (turn, token limits), human approval before merging and an append-only event log for observability.
- Implemented worker heartbeats, failure detection and cancellation to ensure graceful termination of stalled or interrupted runs.
- Developed 105 automated tests and put every agent-generated pull request through type-check, lint and test quality gates.
- Designed and conducted LLM evaluations across four single- and multi-agent configurations using Claude Sonnet and Haiku, covering 32 runs on 15 development tickets. Assessed outputs against predefined acceptance criteria and classified failure modes using the MAST taxonomy through manual and blind LLM-as-a-judge evaluations.
- Agents produced mergeable code for 11 of 15 tickets, with four of nine runs marked as failed still passing acceptance tests.
- Diagnosed and resolved a token-accounting issue causing premature agent termination. Refined agent instructions to reduce average turns per run by 28%, from 15.7 to 11.3.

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
