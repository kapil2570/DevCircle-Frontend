\#
```{=html}
<p align="center">
```
`<img src="/public/images/DevCircle_Logo.png" width="180">`{=html}
```{=html}
</p>
```
```{=html}
<h1 align="center">
```
DevCircle
```{=html}
</h1>
```
```{=html}
<p align="center">
```
`<strong>`{=html}AI‑Powered Developer Collaboration
Platform`</strong>`{=html}
```{=html}
</p>
```
```{=html}
<p align="center">
```
`<i>`{=html}Connect • Collaborate • Learn`</i>`{=html}
```{=html}
</p>
```
```{=html}
<p align="center">
```
[![Live
Demo](https://img.shields.io/badge/Live-Demo-success?style=for-the-badge)](https://www.devcircle.co.in)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)](https://react.dev)
[![Node](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-13AA52?style=for-the-badge&logo=mongodb)](https://mongodb.com)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-RealTime-black?style=for-the-badge&logo=socketdotio)](https://socket.io)

```{=html}
</p>
```
**🌐 Live:** https://www.devcircle.co.in

------------------------------------------------------------------------

# Overview

DevCircle is a production-ready full-stack platform that enables
developers to network, communicate in real time, collaborate with AI,
and continuously assess their technical skills through AI-generated
assessments.

The frontend is built with React, Redux Toolkit and Tailwind CSS while
communicating with a Node.js + Express backend using REST APIs and
Socket.IO.

------------------------------------------------------------------------

# Table of Contents

-   Features
-   Tech Stack
-   Architecture
-   Project Workflow
-   Environment Variables
-   Local Setup
-   Repository Structure
-   Related Repositories
-   Author

------------------------------------------------------------------------

# Features

## 👥 Developer Networking

-   Developer discovery feed
-   Connection requests
-   Accept / Reject requests
-   Connected developer network

------------------------------------------------------------------------

## 💬 Real-Time Chat

-   One-to-one messaging
-   Live online/offline presence
-   Socket.IO room-based communication
-   Persistent conversation history
-   Multi-device session support

------------------------------------------------------------------------

## 🤝 Collaborative AI Workspace

The flagship feature of DevCircle.

### Highlights

-   Shared AI conversation
-   Shared prompt editor
-   Controlled edit ownership
-   Edit request / approval workflow
-   Live Socket.IO synchronization
-   Debounced prompt updates
-   Persistent shared drafts
-   Context-aware Gemini conversations
-   Generation locking

### Workflow

``` text
Developer A ----\
                  \
                   Shared Workspace
                  /
Developer B ----/

        ↓

Edit Request
        ↓
Edit Ownership Granted
        ↓
Live Prompt Synchronization
        ↓
Prompt Submission
        ↓
Conversation Context Retrieval
        ↓
Gemini Response
        ↓
Broadcast To Both Users
```

------------------------------------------------------------------------

## 🧠 AI Assessment Engine

Generate customized technical assessments using natural-language
prompts.

Example:

> Practice advanced React Hooks interview questions.

The engine generates:

-   MCQs
-   Descriptive Questions
-   Mixed Assessments

Every submission is evaluated to produce:

-   Per-question score (0--10)
-   Detailed AI feedback
-   Overall score
-   Performance summary
-   Improvement recommendations

Autosave protects in-progress assessments from accidental refreshes.

------------------------------------------------------------------------

## 📊 Assessment Dashboard

Monitor learning progress using:

-   Average Score
-   Highest Score
-   Pending Assessments
-   Submitted Assessments
-   Last 10 assessment trend
-   Recent assessments
-   Quick actions to resume or review assessments

------------------------------------------------------------------------

# 🏗 Architecture

``` mermaid
flowchart LR

A[React + Redux] -->|REST APIs| B(Express Server)

A <-->|Socket.IO| B

B --> C[(MongoDB)]

B --> D[Google Gemini API]

C --> B
D --> B
```

------------------------------------------------------------------------

# Tech Stack

## Frontend

-   React.js
-   Redux Toolkit
-   React Router
-   Tailwind CSS
-   Socket.IO Client

## Backend

-   Node.js
-   Express.js
-   MongoDB
-   Mongoose
-   Socket.IO
-   JWT Authentication

## AI

-   Google Gemini API

## Deployment

-   AWS EC2
-   PM2
-   Nginx
-   Cloudflare
-   Cloudinary

------------------------------------------------------------------------

# Environment Variables

``` env
VITE_API_BASE_URL=
VITE_SOCKET_BASE_URL=
```

------------------------------------------------------------------------

# Local Setup

``` bash
git clone https://github.com/kapil2570/DevCircle-Frontend.git

cd DevCircle-Frontend

npm install

npm run dev
```

------------------------------------------------------------------------

# Repository Structure

``` text
src
├── Components
├── Pages
├── Redux
├── Helpers
├── Hooks
├── Assets
├── Utils
└── App.jsx
```

------------------------------------------------------------------------

# Related Repositories

Frontend

https://github.com/kapil2570/DevCircle-Frontend

Backend

https://github.com/kapil2570/DevCircle-Backend

------------------------------------------------------------------------

# Author

**Kapil Sahu**

-   LinkedIn: https://www.linkedin.com/in/kapil-sahu1911/
-   GitHub: https://github.com/kapil2570

------------------------------------------------------------------------

⭐ If you like the project, consider giving the repository a star.
