---
title: CV
source: Simran_Singh_CV_InstaLILY.docx (exact wording; phone number removed)
---

MSc Software Development graduate (Distinction, University of Glasgow) with 4+ years in data, research and AI adoption across marketing communications and financial services. Built and evaluated [Relay](https://relay-xzhj.onrender.com) (MSc dissertation), where Claude agents turn tickets into pull requests for human review, learning what breaks on the way to production. Led company-wide generative AI adoption with the CEO at The Mavericks. Starts with the customer's problem, builds and ships software end to end, turns data into evidence-based recommendations for non-technical stakeholders, and tackles unfamiliar challenges iteratively, with curiosity and ownership.

## Projects

**Relay: Agentic Project Management Platform** (MSc Dissertation Project | [relay-xzhj.onrender.com](https://relay-xzhj.onrender.com) | [video demo](https://screen.studio/share/nxqt0zpo))

- Built, tested and deployed a full-stack project tracker (TypeScript, Node.js, React, PostgreSQL) where Claude Sonnet and Haiku agents, given a ticket, write code in a no-network Docker clone of the repository and open GitHub pull requests for human review.

- Engineered the agent loop on the Anthropic API using tool calling, orchestrated runs through a PostgreSQL job queue, and built in guardrails (turn and token limits), human review before merge, and observability (an append-only log of every agent action).

- Added worker heartbeats and run cancellation, so a stuck or crashed run fails cleanly instead of hanging.

- Protected quality and reliability with 105 automated tests and a type-check, lint and test gate on 25 agent pull requests.

- Evaluated single- and multi-agent set-ups over 32 runs on 15 tickets with expected outcomes set in advance, labelling failures (MAST taxonomy) by hand and with a blind LLM-as-a-judge: 11 tickets got mergeable code, but run status was a poor guide to quality.

- Diagnosed and fixed a token budget that re-counted the conversation every turn, cutting runs short (102k counted, not 13k).

**Upty: Website Uptime Monitoring** (Team coursework, semester project | [upty.onrender.com](https://upty.onrender.com))

- Led the project and built the back end of a monitoring platform (Python, Django REST Framework, React, PostgreSQL) that checks websites and APIs on a schedule, logs their status and response times, and opens an incident automatically when one goes down.

- Designed its REST API and data model, tested its outage-detection logic, and deployed it on Render with push-to-deploy releases.

## Professional experience

**Kelvin Rooms & Kelvin Apothecary, Glasgow**

*Marketing and Tech Strategy (part-time)* **July 2026 - Present**

- Building AI-powered workflows with the founder, such as Claude skills that check Shopify product drafts and social media copy against the brand voice, helping a two-brand retail and events business adopt AI in day-to-day work.

**The Mavericks Communications, India**

*Senior Analyst, Data and Research* **January 2023 - June 2025**

- Led an AI-driven digital transformation initiative, working directly with the CEO on internal generative AI workflows and running cross-functional prompt engineering workshops that helped 70+ colleagues in non-technical teams adopt AI tools.

- Built technology-enabled solutions to recurring company problems, like a Python ETL pipeline creating searchable awards and events databases with 90%-accurate machine learning deduplication, adopted organisation-wide after inductions I ran.

- Turned analysis into actionable client recommendations, such as peer-sentiment tracking for the Michael & Susan Dell Foundation.

- Started "Data Debunked" problem-solving sessions with colleagues and ran data-visualisation workshops for interns.

*Reputation Analyst, Data and Research* **December 2021 - December 2022**

- Self-taught NLP in Python (Hugging Face) to analyse unstructured social media sentiment across 17 industries for the Voice of Influence report; one finding linked each CEO tweet to a 3.8% engagement rise for a billion-dollar food-tech brand.

**Composite Securities Ltd, India**

*Research Analyst, ESG and Impact Investing; transitioned to Data Analyst* **January 2020 - July 2021**

- Automated weekly customer-behaviour reports for marketing campaigns; helped improve ESG investment engagement by 12%.

## Education

**MSc Software Development, University of Glasgow:** GPA 18.9/22, Distinction; World Changers Glasgow Scholarship **September 2026**

Computer science modules: Software Engineering, Programming for AI, Algorithms & Data Structures, Databases, HCI

**PG Diploma in Data Science (Data Engineering specialisation), IIIT Bangalore, India:** 3.76/4 **December 2021**

Cloud data pipelines on AWS (RDS, Spark, Redshift) for a bank's ATM data, real-time KPI processing with Kafka, and credit risk analysis

**PG Diploma in Sustainability Science, IGNOU, India:** First Division with Distinction **June 2019**

**Bachelor of Commerce (Honours), GD Goenka University, India:** 9.08/10 **May 2018**

## Skills

**Languages & Frameworks:** Python, SQL, JavaScript, React, TypeScript, Node.js, Django REST Framework, REST APIs, TanStack Start

**AI & Machine Learning:** AI agents, multi-agent systems, LLMs, tool calling, prompt and context engineering, LLM evaluation, guardrails, observability, Anthropic Claude, OpenAI and Google Gemini APIs, Claude Code, Hugging Face, PyTorch, scikit-learn, NLP

**Cloud, DevOps & Data:** AWS (EC2, S3, Redshift), Docker, CI/CD, automated testing, Git, GitLab, PostgreSQL, Kafka, Spark, pandas

**Professional skills:** problem-solving and analytical skills, cross-functional collaboration, Agile, design patterns, requirements analysis

## Continuous learning

**In progress:** LLM Engineering with RAG, QLoRA; AI Agents and MCP; MLOps - *by Ed Donner, CTO at Nebula.io*
