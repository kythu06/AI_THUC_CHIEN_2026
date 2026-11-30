# Architecture Design: Team Portfolio Website (MVP)

**Date:** 2026-11-30  
**Status:** accepted  
**Owner:** Software Architect (`open-sdlc-skills`)  
**Related:** [SRS-team-website.md](../product/SRS-team-website.md), GitHub Project #3

---

## 1. Tech Stack & Rationale
- **Frontend:** React 19 + TypeScript + Vite + Vanilla Modern CSS (Design System with CSS variables, responsive grid, glassmorphism & accessible modal).
- **Backend:** Node.js 24 + Express 5 + TypeScript + `node:sqlite` (tích hợp sẵn trong Node 24, không cần native compiler).
- **Validation & Testing:**
  - `zod` cho runtime validation ở boundary API.
  - `vitest` + `supertest` cho Backend Unit/API integration tests.
  - `@playwright/test` cho End-to-End (E2E) browser verification trên Desktop (1440px) và Mobile (375px).

---

## 2. Database Schema (`node:sqlite`)
- **`team_overview`**:
  - `id` (INTEGER PRIMARY KEY)
  - `team_name`, `slogan`, `description`, `founded_year`, `contact_email`, `github_url`
- **`members`**:
  - `id` (TEXT PRIMARY KEY)
  - `name`, `role` (`PM` | `BA` | `FE` | `BE`), `role_title`, `avatar_url`, `short_bio`, `full_bio`, `experience_years`
  - `skills_json` (TEXT — JSON array)
  - `projects_json` (TEXT — JSON array)
  - `contacts_json` (TEXT — JSON object)

Dữ liệu được tự động seed từ `data/team.seed.json` khi khởi tạo database nếu bảng còn trống.

---

## 3. Typed API Contracts
- `GET /api/health` → `{ ok: true, status: "healthy" }`
- `GET /api/team` → `TeamOverview`
- `GET /api/members?role=PM|BA|FE|BE` → `MemberSummary[]` (400 nếu `role` ngoài enum hợp lệ)
- `GET /api/members/:id` → `MemberDetail` (404 nếu không tồn tại)

---

## 4. Verification Plan
- **Unit & API Tests (`npm test`):** Kiểm chứng schema, seed loader, filter `?role=`, lỗi `400`/`404`, và dữ liệu `team.seed.json`.
- **E2E Tests (`npm run test:e2e`):** Kiểm chứng toàn bộ AC1–AC5 trên trình duyệt Chromium ở Desktop và Mobile, kèm chụp ảnh màn hình minh chứng.
