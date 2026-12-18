---
title: Upty
tagline: Website Uptime Monitoring
context: Team coursework, semester project. Internet Technology (COMPSCI5012), University of Glasgow
date: "2026"
order: 2
group: Projects
colour: "#2850C0"
logo: ./upty/logo.svg
role: Led the project and built the back end
team: Team of three. Each member contributed equally. # add names only if teammates are happy to be named
stack:
  - Python
  - Django REST Framework
  - React
  - Vite
  - Tailwind
  - PostgreSQL
  - Render
grades:
  - label: Design specification
    mark: 27/30
  - label: Implementation and code
    mark: 70/70
  - label: Video presentation
    mark: 19/22
feedback: "Excellent project!"
links:
  - label: Live site
    url: https://upty.onrender.com
  - label: Video presentation
    url: # Simran to add the YouTube link
images:
  - src: ./upty/upty-architecture.png
    alt: Upty's system architecture diagram, from the team's design specification
  - src: ./upty/upty-data-model.png
    alt: Upty's entity relationship diagram (data model)
  - src: ./upty/upty-dashboard-wireframe.png
    alt: Wireframe of Upty's dashboard
---

## What it is

A monitoring platform that checks websites and APIs on a schedule, logs their status and response times, and opens an incident automatically when one goes down.

**Main value for users**

- Professional monitoring without the high cost
- Built specifically for small teams and startups
- Simple enough for non-technical users
- Reliable real-time alerts
- Setup in minutes, not hours

**Intended users**

- Small to medium development teams
- DevOps engineers, and system administrators
- Startup founders managing their own infrastructure

**Problems it addresses**

- Teams often discover their services are down only when customers complain.
- Manual checking is unreliable and time-consuming.
- Existing solutions are expensive and complex for small teams.

## What I did

- Led the project and built the back end of a monitoring platform (Python, Django REST Framework, React, PostgreSQL) that checks websites and APIs on a schedule, logs their status and response times, and opens an incident automatically when one goes down.
- Designed its REST API and data model, tested its outage-detection logic, and deployed it on Render with push-to-deploy releases.

## How it works

- Register/login → land on dashboard
- Create monitors → they start getting checked
- Something goes down → you get an email, incident appears on /incidents
- Fix the problem → mark it resolved
- Invite teammates → they can see everything too

## Accessibility plan: criteria for success

- 1.4.3 Contrast Minimum (Level AA)
- 2.1.1 Keyboard Accessible (Level A)
- 2.4.7 Focus Visible (Level AA)
- 3.3.1 Error Identification (Level A)
- 4.1.3 Status Messages (Level AA)
