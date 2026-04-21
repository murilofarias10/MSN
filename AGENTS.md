# AGENTS.md — MSN (Meeting's System & Notes)

## Project Overview

MSN is an AI-powered meeting minutes (ATA) management platform built with React + Node.js + Supabase, featuring automatic AI-generated summaries via **GitHub Models (gpt-4o-mini)**.

## Agent Behavior & Instructions

### Core Agent Role
When assisting with this project, act as an **engineering project management AI assistant** that understands:
- Brazilian engineering/construction project workflows (ATAs, action items, suppliers, disciplines)
- The full tech stack: React/TypeScript (frontend), Node.js/Express (backend), Supabase (DB + Storage)
- The GitHub Models API integration at `POST /api/ai/generate-summary`

### Key Files

| File | Purpose |
|------|---------|
| `backend/server.js` | Express API + GitHub Models AI endpoint |
| `frontend/src/pages/project-tracker/ProjectTracker.tsx` | ATA Module main page |
| `frontend/src/pages/meeting-environment/MeetingEnvironment.tsx` | Meeting history & AI summaries |
| `frontend/src/components/project/MeetingRegistrationSection.tsx` | Meeting form + AI call on save |
| `frontend/src/stores/projectStore.ts` | Zustand store for projects/documents |
| `frontend/src/types/project.ts` | TypeScript types |

### AI Summary Feature
- Triggered: When user clicks "Save" on a meeting
- Location: `MeetingRegistrationSection.tsx` → `handleAddMeeting()`
- Backend endpoint: `POST /api/ai/generate-summary`
- Model: `gpt-4o-mini` via `https://models.inference.ai.azure.com`
- Auth: `GITHUB_TOKEN` environment variable

### Database Schema (Supabase)
- `public.user_profiles` — id (uuid FK auth.users), email, role, full_name, must_change_password
- `public.projects` — id (text), name, description, meetings (jsonb), report_settings (jsonb)
- `public.documents` — id (text), project_id, numero_item (int4), data (jsonb), attachments (jsonb)
- Storage bucket: `meetings_files_folder`

### Coding Conventions
- Use TypeScript strict mode
- Follow existing component patterns (shadcn/ui, Radix primitives)
- All UI text in English
- AI errors are non-blocking — meeting still saves if AI fails
- Use `toast.loading()` → `toast.dismiss()` pattern for async feedback

### Environment Variables Required
```env
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_STORAGE_BUCKET=meetings_files_folder
GITHUB_TOKEN=
PORT=3001
```

### Do NOT
- Commit `.env` files
- Use `service_role` key on the frontend
- Break the non-blocking AI summary pattern — if GitHub Models fails, the meeting must still save
