# AGENTS.md — MSN (Meeting's System & Notes)

## Project Overview

MSN is an AI-powered meeting minutes (ATA) management platform built with React + Node.js + Supabase, featuring two AI agents powered by **GitHub Models (gpt-4o-mini)**:

1. **AI Meeting Summary** — auto-generated executive summary every time a meeting is saved
2. **Project Chatbot** — floating chat bubble for natural-language Q&A about any project

## Agent Behavior & Instructions

### Core Agent Role
When assisting with this project, act as an **engineering project management AI assistant** that understands:
- Brazilian engineering/construction project workflows (ATAs, action items, suppliers, disciplines)
- The full tech stack: React/TypeScript (frontend), Node.js/Express (backend), Supabase (DB + Storage)
- Both AI endpoints:
  - `POST /api/ai/generate-summary` — ATA summary generator
  - `POST /api/ai/project-chat` — conversational project Q&A chatbot

### Key Files

| File | Purpose |
|------|---------|
| `backend/server.js` | Express API + both GitHub Models AI endpoints |
| `frontend/src/pages/project-tracker/ProjectTracker.tsx` | ATA Module main page |
| `frontend/src/pages/meeting-environment/MeetingEnvironment.tsx` | Meeting history, AI summaries, hosts ProjectChatbot |
| `frontend/src/components/project/MeetingRegistrationSection.tsx` | Meeting form + AI summary call on save |
| `frontend/src/components/chatbot/ProjectChatbot.tsx` | Floating chat bubble UI + multi-turn conversation logic |
| `frontend/src/stores/projectStore.ts` | Zustand store for projects/documents |
| `frontend/src/types/project.ts` | TypeScript types |

### AI Feature 1 — Meeting Summary
- Triggered: When user clicks "Save" on a meeting
- Location: `MeetingRegistrationSection.tsx` → `handleAddMeeting()`
- Backend endpoint: `POST /api/ai/generate-summary`
- Model: `gpt-4o-mini` via `https://models.inference.ai.azure.com`
- Auth: `GITHUB_TOKEN` environment variable
- Output: Four structured sections — Key Points Discussed, Action Items, Referenced Documents, Conclusion
- Non-blocking: meeting saves even if AI call fails

### AI Feature 2 — Project Chatbot
- Location: `ProjectChatbot.tsx` — floating chat bubble rendered inside `MeetingEnvironment.tsx`
- Backend endpoint: `POST /api/ai/project-chat`
- Model: `gpt-4o-mini` via `https://models.inference.ai.azure.com`
- Auth: `GITHUB_TOKEN` environment variable
- Context sent: full project meetings array + all project documents (action items)
- Conversation: supports multi-turn dialogue via `conversationHistory` array in request body
- Non-blocking: chat errors show a user-friendly message, do not affect the rest of the UI
- UI: teal floating button (bottom-right), expands to 380×520px panel, auto-scrolls to latest message

### Database Schema (Supabase)
- `public.user_profiles` — id (uuid FK auth.users), email, role, full_name, must_change_password
- `public.projects` — id (text), name, description, meetings (jsonb), report_settings (jsonb)
- `public.documents` — id (text), project_id, numero_item (int4), data (jsonb), attachments (jsonb)
- Storage bucket: `meetings_files_folder`

### Coding Conventions
- Use TypeScript strict mode
- Follow existing component patterns (shadcn/ui, Radix primitives)
- All UI text in English
- AI errors are non-blocking — meetings save and chatbot shows a graceful error if GitHub Models fails
- Use `toast.loading()` → `toast.dismiss()` pattern for async feedback
- Chatbot messages use `role: "user" | "assistant"` — keep consistent with OpenAI chat format
- Never send `service_role` key to the frontend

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
- Break the non-blocking AI pattern — both the summary generator and the chatbot must fail gracefully without disrupting the core meeting workflow
- Remove `conversationHistory` from chatbot requests — it is required for multi-turn memory
- Change the teal (`teal-600`) color scheme of the chatbot without updating all related Tailwind classes together
