# MSN — Meeting's System & Notes

> **🏆 Vancouver Web Summit 2026 — GitHub Copilot SDK Hackathon submission**  
> *"Build an Agent Into Any App"* · Sponsored by [Kubik Engenharia](https://kubik.eng.br/)

[![Hackathon](https://img.shields.io/badge/Hackathon-Vancouver%20Web%20Summit%202026-blue)](https://github.com/microsoft/Vancouver-Web-Summit-2026-GitHub-Copilot-SDK-Hackathon)
[![GitHub Models](https://img.shields.io/badge/AI-GitHub%20Models%20%7C%20gpt--4o--mini-green)](https://github.com/marketplace/models/azure-openai/gpt-4o-mini)
[![Supabase](https://img.shields.io/badge/Database-Supabase-3ECF8E)](https://supabase.com)

---

## 📋 What is MSN?

**MSN (Meeting's System & Notes)** is an AI-powered meeting minutes management platform built for engineering and construction projects. It replaces manual, error-prone ATA (Ata de Reunião / Meeting Minutes) processes with an intelligent, structured workflow featuring two deeply embedded **AI agents** powered by **GitHub Models (gpt-4o-mini)**:

1. **AI Meeting Summary** — automatically generated when a meeting is saved
2. **Project Chatbot** — a floating AI assistant that answers natural-language questions about any project

### The Problem
Engineering companies like Kubik Engenharia manage dozens of complex technical meetings per month. Each meeting generates:
- A formal ATA document with action items, responsible parties, and deadlines
- Attachments (drawings, specs, photos)
- Change history across multiple revisions

Writing accurate, professional meeting summaries is time-consuming and inconsistent. Critical decisions get buried in long documents. Finding specific information across dozens of meetings requires searching through pages of records manually.

### The Solution
MSN embeds **two AI agents** directly into the meeting workflow:

#### Agent 1 — AI Meeting Summary
1. Engineer fills in the meeting header (date, number, supplier, discipline, participants)
2. Documents and action items are tracked in a live spreadsheet grid
3. On **Save**, GitHub Models (gpt-4o-mini) reads the full meeting context — header fields, all action items, statuses, responsible parties, and file attachments — and generates a structured **executive summary** with four sections: Key Points Discussed, Action Items, Referenced Documents, and Conclusion
4. The summary is permanently stored with the meeting and displayed in the Meeting Environment
5. When a meeting is **edited** and re-saved, the AI regenerates the summary incorporating the changes

#### Agent 2 — Project Chatbot
1. A floating chat bubble appears on every project page
2. Users ask natural-language questions: *"What's overdue?", "Who is responsible for the structural drawings?", "Summarize last month's meetings"*
3. The chatbot receives the full project context — all meetings, action items, statuses, participants, notes, and AI summaries — and answers conversationally with multi-turn memory
4. Powered by `gpt-4o-mini` via `POST /api/ai/project-chat`

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS |
| **Backend** | Node.js, Express |
| **AI** | GitHub Models API · `gpt-4o-mini` (via GitHub Copilot SDK ecosystem) |
| **Database** | Supabase (PostgreSQL + Storage) |
| **UI** | Radix UI, shadcn/ui |
| **Auth** | Supabase Auth with RLS |
| **Deploy** | Render (backend + frontend served together) |

---

## 🤖 AI Features — GitHub Models Integration

### Agent 1: AI Meeting Summary

When a user saves an ATA, the backend calls the **GitHub Models API** (`models.inference.ai.azure.com`) with `gpt-4o-mini`:

```
POST /api/ai/generate-summary
```

The model receives:
- Meeting date, number, supplier, discipline
- Participants list
- All action items (topic, detail, status, responsible, dates)
- Attachment filenames
- Meeting notes/details

And returns a structured summary with four sections — Key Points Discussed, Action Items, Referenced Documents, and Conclusion — stored permanently with the meeting and displayed with a "GitHub Models · gpt-4o-mini" badge.

### Agent 2: Project Chatbot

A floating chat bubble on every project page allows natural-language Q&A:

```
POST /api/ai/project-chat
```

The model receives:
- Full project context (all meetings + all action items)
- Conversation history for multi-turn dialogue
- The user's question

The chatbot can answer questions like:
- *"What meetings happened in March?"*
- *"Which items are still pending?"*
- *"Who is responsible for the concrete pour?"*
- *"Summarize the last three meetings"*

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      MSN Frontend (React)                        │
│  ┌─────────────┐  ┌──────────────┐  ┌────────────────┐          │
│  │ ATA Module  │  │   Meeting    │  │   Document     │          │
│  │  (Project   │  │ Environment  │  │   Monitor      │          │
│  │  Tracker)   │  │  (History)   │  │  (Dashboard)   │          │
│  └──────┬──────┘  └──────────────┘  └────────────────┘          │
│         │ Save ATA          ↑ ProjectChatbot (floating bubble)   │
└─────────┼───────────────────────────────────────────────────────┘
          │
┌─────────▼───────────────────────────────────────────────────────┐
│                    Express Backend (Node.js)                      │
│  ┌──────────────────┐    ┌────────────────────────────────────┐  │
│  │  REST API        │    │  AI Endpoints (GitHub Models)      │  │
│  │  /api/projects   │    │  POST /api/ai/generate-summary     │  │
│  │  /api/documents  │    │    → ATA executive summary         │  │
│  │  /api/upload     │    │  POST /api/ai/project-chat         │  │
│  └──────┬───────────┘    │    → Conversational project Q&A   │  │
│         │                └────────────────────────────────────┘  │
└─────────┼───────────────────────────────────────────────────────┘
          │
┌─────────▼───────────────────────────────────────────────────────┐
│                         Supabase                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────┐          │
│  │  projects    │  │  documents   │  │  Storage      │          │
│  │  (meetings   │  │  (items +    │  │  (file        │          │
│  │   as JSONB)  │  │  history)    │  │  attachments) │          │
│  └──────────────┘  └──────────────┘  └───────────────┘          │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A [Supabase](https://supabase.com) project
- A GitHub Token with access to [GitHub Models](https://github.com/marketplace/models)

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/murilofarias10/MSN.git
   cd MSN
   ```

2. **Backend setup**
   ```bash
   cd backend
   cp ../.env.example .env
   # Fill in your Supabase and GitHub credentials
   npm install
   npm run dev
   ```

3. **Frontend setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Environment variables** (see `.env.example`):
   ```env
   SUPABASE_URL=your_supabase_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_STORAGE_BUCKET=meetings_files_folder
   GITHUB_TOKEN=your_github_token_for_models_api
   ```

### Database Setup

The Supabase schema is created automatically via SQL migrations. Required tables:
- `user_profiles` — linked to `auth.users`, stores role (`super_admin` / `viewer`)
- `projects` — project metadata with meetings stored as JSONB
- `documents` — action items with history, attachments, and status tracking

---

## 📦 Deployment on Render

1. Create a new **Web Service** on [Render](https://render.com)
2. Connect your GitHub repo
3. Set **Build Command**: `cd frontend && npm install && npm run build && cd ../backend && npm install`
4. Set **Start Command**: `cd backend && node server.js`
5. Add environment variables:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_STORAGE_BUCKET`
   - `GITHUB_TOKEN`
   - `VITE_SUPABASE_URL` (build arg)
   - `VITE_SUPABASE_ANON_KEY` (build arg)

Or use the included `render.yaml` for one-click deploy.

---

## 🏆 Hackathon Details

| Field | Value |
|-------|-------|
| **Event** | Vancouver Web Summit 2026 — GitHub Copilot SDK Hackathon |
| **Theme** | "Build an Agent Into Any App" |
| **Submission deadline** | April 26, 2026 |
| **Company** | [Kubik Engenharia](https://kubik.eng.br/) |
| **SDK used** | GitHub Copilot SDK ecosystem · GitHub Models API |
| **Model** | `gpt-4o-mini` via `models.inference.ai.azure.com` |
| **AI Agents** | 2 — Meeting Summary Generator + Project Chatbot |

### Scoring alignment
- ✅ **Customer/Business Value (30 pts)**: Solves a real pain point for Kubik Engenharia's project management — reduces summary writing time and gives instant answers about project status
- ✅ **Technical Execution (25 pts)**: Full-stack working solution with Supabase, two AI integrations, file storage, and multi-turn conversation memory
- ✅ **SDK Leverage (25 pts)**: GitHub Models API integrated as two distinct agentic workflows inside the app — one proactive (auto-summary on save), one interactive (chatbot Q&A)
- ✅ **Storytelling (20 pts)**: Clear problem → solution → demo flow with real engineering project use case

---

## 📁 Project Structure

```
MSN/
├── frontend/               # React + Vite + Tailwind
│   └── src/
│       ├── pages/
│       │   ├── project-tracker/       # ATA Module (main data entry)
│       │   ├── meeting-environment/   # Meeting history & AI summaries
│       │   └── document-monitor/     # Status dashboard
│       ├── components/
│       │   ├── chatbot/
│       │   │   └── ProjectChatbot.tsx # Floating AI chat bubble
│       │   └── project/
│       │       └── MeetingRegistrationSection.tsx  # AI summary on save
│       └── stores/
├── backend/                # Node.js + Express
│   └── server.js           # API + two GitHub Models AI endpoints
├── AGENTS.md               # Agent instructions for Cursor
├── apm.yml                 # APM manifest
├── mcp.json                # MCP server configuration
├── Dockerfile              # Docker build
├── render.yaml             # Render deployment config
└── README.md
```

---

## 📄 License

MIT — see [LICENSE](LICENSE)

---

*Built with ❤️ for the Vancouver Web Summit 2026 hackathon · Powered by GitHub Models & Supabase*
