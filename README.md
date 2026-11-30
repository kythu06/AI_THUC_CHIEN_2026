# Team Portfolio Website — ADLC01 (AI Thực Chiến 2026)

Website giới thiệu thông tin tổng quan của Team và hồ sơ chi tiết của **4 thành viên chủ chốt (`PM`, `BA`, `FE`, `BE`)**, được tổ chức theo kiến trúc tách biệt **`frontend/`** và **`backend/`** và quản lý theo quy chuẩn **`open-sdlc-skills`**.

- **GitHub Project:** [Team Website (PM, BA, FE, BE) — SRS & Sprint 1](https://github.com/users/kythu06/projects/3/views/1)
- **Tài liệu SRS:** [docs/product/SRS-team-website.md](docs/product/SRS-team-website.md)
- **Thiết kế kiến trúc:** [docs/architecture/team-website-design.md](docs/architecture/team-website-design.md)

## Cấu trúc thư mục
```text
├── backend/              # Node.js 24 + Express 5 + TypeScript + node:sqlite
│   ├── data/             # team.seed.json & SQLite DB
│   ├── src/              # API routes, DB repository, Zod schemas
│   └── tests/            # Unit & API integration tests
├── frontend/             # React 19 + TypeScript + Vite + Responsive CSS
│   └── src/              # Components (Hero, RoleFilter, MemberCard, Modal)
├── e2e/                  # Playwright E2E tests (Desktop & Mobile)
└── docs/                 # SRS & Architecture Docs
```

## Chạy dự án
```bash
npm install               # Cài đặt toàn bộ workspaces (backend + frontend)
npm run dev               # Chạy song song Frontend (5175) & Backend (3005)
npm run check             # Typecheck + Backend API Tests + Build cả 2 workspace
npm run test:e2e          # Kiểm thử E2E bằng Playwright Chromium
```
