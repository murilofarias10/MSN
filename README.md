# MSN — Meeting's System & Notes

> **🏆 Vancouver Web Summit 2026 — GitHub Copilot SDK Hackathon submission**  
> *"Build an Agent Into Any App"* · Sponsored by [Kubik Engenharia](https://kubik.eng.br/)

[![Hackathon](https://img.shields.io/badge/Hackathon-Vancouver%20Web%20Summit%202026-blue)](https://github.com/microsoft/Vancouver-Web-Summit-2026-GitHub-Copilot-SDK-Hackathon)
[![GitHub Models](https://img.shields.io/badge/AI-GitHub%20Models%20%7C%20gpt--4o--mini-green)](https://github.com/marketplace/models/azure-openai/gpt-4o-mini)
[![Supabase](https://img.shields.io/badge/Database-Supabase-3ECF8E)](https://supabase.com)

---

## 📋 What is MSN?

**MSN (Meeting's System & Notes)** is an AI-powered meeting minutes management platform built for engineering and construction projects. It replaces manual, error-prone ATA (Ata de Reunião / Meeting Minutes) processes with an intelligent, structured workflow where every saved meeting automatically receives an **AI-generated executive summary** powered by **GitHub Models (gpt-4o-mini)**.

### The Problem
Engineering companies like Kubik Engenharia manage dozens of complex technical meetings per month. Each meeting generates:
- A formal ATA document with action items, responsible parties, and deadlines
- Attachments (drawings, specs, photos)
- Change history across multiple revisions

Writing accurate, professional meeting summaries is time-consuming and inconsistent. Critical decisions get buried in long documents.

### The Solution
MSN embeds an **AI agent** directly into the meeting workflow:
1. Engineer fills in the meeting header (date, number, supplier, discipline, participants)
2. Documents and action items are tracked in a live spreadsheet grid
3. On **Save**, GitHub Models (gpt-4o-mini) reads the full meeting context — header fields, all action items, statuses, responsible parties, and file attachments — and generates a professional **executive summary**
4. The summary is permanently stored with the meeting and displayed in the Meeting Environment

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

## 🤖 AI Feature — GitHub Models Integration

When a user saves an ATA, the backend calls the **GitHub Models API** (`models.inference.ai.azure.com`) with `gpt-4o-mini`:

```
POST /api/ai/generate-summary
```

The model receives:
- Meeting date, number, supplier, discipline
- Participants list
- All action items (topic, detail, status, responsible, dates)
- Attachment filenames

And returns a **200-word professional executive summary** in English that is stored with the meeting and displayed with a "GitHub Models · gpt-4o-mini" badge.

When a meeting is **edited** and re-saved, the AI regenerates the summary incorporating the changes.

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    MSN Frontend (React)                  │
│  ┌─────────────┐  ┌──────────────┐  ┌────────────────┐  │
│  │ ATA Module  │  │   Meeting    │  │   Document     │  │
│  │  (Project   │  │ Environment  │  │   Monitor      │  │
│  │  Tracker)   │  │  (History)   │  │  (Dashboard)   │  │
│  └──────┬──────┘  └──────────────┘  └────────────────┘  │
│         │ Save ATA                                        │
└─────────┼───────────────────────────────────────────────┘
          │
┌─────────▼───────────────────────────────────────────────┐
│                  Express Backend (Node.js)               │
│  ┌──────────────────┐    ┌────────────────────────────┐  │
│  │  REST API        │    │  AI Summary Endpoint       │  │
│  │  /api/projects   │    │  POST /api/ai/generate-    │  │
│  │  /api/documents  │    │  summary                   │  │
│  │  /api/upload     │    │  → GitHub Models API       │  │
│  └──────┬───────────┘    │     gpt-4o-mini            │  │
│         │                └────────────────────────────┘  │
└─────────┼───────────────────────────────────────────────┘
          │
┌─────────▼───────────────────────────────────────────────┐
│                    Supabase                             │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────┐  │
│  │  projects    │  │  documents   │  │  Storage      │  │
│  │  (meetings   │  │  (items +    │  │  (file        │  │
│  │   as JSONB)  │  │  history)    │  │  attachments) │  │
│  └──────────────┘  └──────────────┘  └───────────────┘  │
└─────────────────────────────────────────────────────────┘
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

### Scoring alignment
- ✅ **Customer/Business Value (30 pts)**: Solves a real pain point for Kubik Engenharia's project management
- ✅ **Technical Execution (25 pts)**: Full-stack working solution with Supabase, AI integration, file storage
- ✅ **SDK Leverage (25 pts)**: GitHub Models API integrated as an agentic workflow inside the app
- ✅ **Storytelling (20 pts)**: Clear problem → solution → demo flow

---

## 📁 Project Structure

```
MSN/
├── frontend/               # React + Vite + Tailwind
│   └── src/
│       ├── pages/
│       │   ├── project-tracker/    # ATA Module (main data entry)
│       │   ├── meeting-environment/ # Meeting history & AI summaries
│       │   └── document-monitor/  # Status dashboard
│       ├── components/
│       └── stores/
├── backend/                # Node.js + Express
│   └── server.js           # API + GitHub Models AI endpoint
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
