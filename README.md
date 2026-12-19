<div align="center">

# LA’IB AI | لَعِب

**Turn your day into smart activities.**  
نحوّل يومك لأنشطة ذكية

🏆 **First Place — Nashathon Sports Hackathon 2026**

[Live Demo](https://laib-ai.vercel.app/) · [Source Code](https://github.com/0Shahad0/laib-ai)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![OpenAI](https://img.shields.io/badge/AI-OpenAI-12335C)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed-Vercel-black?logo=vercel)

</div>

## Overview

LA’IB AI is an Arabic-first, AI-powered interactive activity platform that turns everyday moments into opportunities for movement, learning, cultural discovery, and social play. Instead of relying solely on fixed question banks, LA’IB generates structured activities tailored to the user's selected preferences and context.

Built by a two-person team during Nashathon, the project won first place at the sports innovation hackathon held in Hail, Saudi Arabia, on December 6–9, 2026.

## Four interactive experiences

| Path | Experience |
| --- | --- |
| **Move** | Short movement activities, puzzles, and sports-themed challenges. |
| **Classroom** | Interactive science, history, and mathematics activities adapted to subject, grade, and duration. |
| **Explore** | Location-based cultural discovery and challenges inspired by landmarks in Hail. |
| **Together** | AI-generated group competitions for 2–6 teams, customized by age group, topic, difficulty, and duration. |

## Key features

- On-demand Arabic activity generation using the OpenAI Responses API.
- Structured JSON responses and Zod validation before rendering generated challenges.
- Interactive game mechanics, first-attempt scoring, team competition, and progress feedback.
- Context-aware in-app AI assistant and a feedback submission interface.
- Responsive Arabic-first interface with distinct visual identities for the four paths.
- Server-side API credentials, generation request safeguards, and error handling.

## Technical architecture

```mermaid
flowchart LR
    A[React interface] --> B[API endpoints]
    B --> C[AI generation services]
    C --> D[OpenAI Responses API]
    D --> C
    C --> E[JSON and Zod validation]
    E --> B
    B --> A
    A --> F[Game logic and local progress]
```

The application separates AI-generated content from application-controlled game mechanics. Generation services construct context-specific prompts, parse and validate responses, and return structured content to the interface. The client renders supported challenge types and manages interaction and scoring.

| Layer | Technologies |
| --- | --- |
| Frontend | React, JavaScript, TypeScript, Tailwind CSS, React Router, Lucide |
| Backend | Node.js, Express, Vercel Functions |
| AI | OpenAI Responses API, prompt engineering, structured JSON generation |
| Validation | Zod |
| Development | Vite, Oxlint, Git, GitHub |
| Deployment | Vercel |

## Getting started

Use a Node.js version compatible with Vite 8 (Node.js 22.12+ recommended).

```bash
git clone https://github.com/0Shahad0/laib-ai.git
cd laib-ai
npm install
```

Copy `.env.example` to `.env` and configure your own OpenAI API credentials and an available model:

```dotenv
OPENAI_API_KEY=
OPENAI_MODEL=
```

The optional feedback integration uses `FEEDBACK_WEBHOOK_URL` and `FEEDBACK_WEBHOOK_SECRET`. Keep credentials server-side and never commit your populated environment file.

```bash
npm run dev
```

Open the local URL printed by Vite. The development server includes middleware for the AI generation, assistant, and feedback endpoints.

Other commands:

```bash
npm run build
npm run lint
npm run preview
```

## Team & contributions

### [Ghala Bander Alsuna Allah](https://github.com/Ghala-ai-hub)
**Team Lead · AI & Full-Stack Developer**

- User interface and experience design, frontend implementation, and deployment.
- OpenAI-powered Together challenge generation, prompt design, and structured response validation.
- Team competition logic, independent scoring, and integration of interactive competition screens.
- Assistant context updates and API routing integration.

### [Shahad Turki Alshammari](https://github.com/0Shahad0)
**AI & Backend Developer**

- Shared OpenAI integration and AI experience generation services.
- Classroom and location-based Explore generation, prompt refinement, and response handling.
- Integration of generated experiences with interactive activities and scoring.

Both team members contributed to the shared product, integration, testing, and refinement during the hackathon.

## Project status & roadmap

LA’IB AI is a functional hackathon prototype. User accounts, persistent server-side user data, subscription billing, and institutional partnerships are planned rather than presented as completed features. Future work includes expanding activity categories, improving generation reliability, and developing tailored experiences for educational and cultural organizations.

## Recognition

**First Place — Nashathon Sports Hackathon 2026**  
Hail, Saudi Arabia · December 6–9, 2026  
Organized by Nashat Association for Community Sports.

---

<div align="center">

**LA’IB AI — Learn. Move. Explore. Play together.**

[Try LA’IB](https://laib-ai.vercel.app/)

</div>
