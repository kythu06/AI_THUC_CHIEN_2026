# Team Portfolio Website — ADLC01 (AI Thực Chiến 2026)

Website giới thiệu thông tin tổng quan của Team và hồ sơ chi tiết của **4 thành viên chủ chốt (`PM`, `BA`, `FE`, `BE`)**, được phát triển và quản lý theo quy chuẩn **`open-sdlc-skills`**.

- **GitHub Project:** [Team Website (PM, BA, FE, BE) — SRS & Sprint 1](https://github.com/users/kythu06/projects/3/views/1)
- **Tài liệu SRS:** [docs/product/SRS-team-website.md](docs/product/SRS-team-website.md)
- **Thiết kế kiến trúc:** [docs/architecture/team-website-design.md](docs/architecture/team-website-design.md)
- **Dữ liệu mẫu:** [data/team.seed.json](data/team.seed.json)

## Công nghệ sử dụng
- **Frontend:** React 19, TypeScript, Vite, Responsive CSS
- **Backend:** Node.js 24, Express 5, TypeScript, `node:sqlite` (tích hợp sẵn), Zod
- **Kiểm thử:** Vitest + Supertest (Unit/API), Playwright (E2E Desktop & Mobile)

## Chạy dự án
```bash
npm install
npm run dev        # Frontend: http://127.0.0.1:5175 | API: http://127.0.0.1:3005
npm run check      # Typecheck + Unit/API Tests + Production Build
npm run test:e2e   # Kiểm thử E2E bằng Playwright Chromium
```
