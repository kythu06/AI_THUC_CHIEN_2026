# SOFTWARE REQUIREMENTS SPECIFICATION (SRS)
## Dự án: Website Giới thiệu Team (Team Portfolio & Profile Hub)

- **Mã tài liệu:** SRS-TEAM-WEB-01
- **Phiên bản:** 1.0 (MVP)
- **Tác giả:** Open-SDLC Team (Phân tích theo quy chuẩn open-sdlc-skills)
- **Dựa trên:** `user-story-team-website.md`
- **Trạng thái:** Reviewed / Ready for Sprint Execution

---

## 1. TỔNG QUAN DỰ ÁN (Product Overview)

### 1.1. Bối cảnh & Vấn đề (Problem Statement)
Khách truy cập (đối tác hợp tác, khách hàng tiềm năng, nhà tuyển dụng) cần nắm bắt nhanh chóng, trực quan năng lực tổng thể của nhóm phát triển cũng như hồ sơ chuyên môn, kinh nghiệm thực chiến của từng thành viên (gồm 4 vai trò chủ chốt: PM, BA, FE, BE).  
Hiện tại chưa có một cổng thông tin tập trung, dẫn đến việc chứng minh năng lực đội ngũ bị phân tán và tốn thời gian trao đổi.

### 1.2. Mục tiêu sản phẩm (Product Goals)
- Cung cấp một website hiện đại, chuyên nghiệp, tải trang nhanh (< 1.5s), tương thích đa thiết bị (Responsive).
- Giới thiệu tổng quan định hướng của Team và hồ sơ chi tiết của đúng **4 thành viên** sáng lập.
- Quản lý dữ liệu tập trung qua Backend API để dễ dàng mở rộng và cập nhật về sau.

### 1.3. Chỉ số thành công (Success Metrics)
| Tiêu chí | Mục tiêu MVP | Phương thức đo |
| :--- | :--- | :--- |
| **Tốc độ tải trang** | LCP < 1.5 giây | Lighthouse / DevTools Performance |
| **Tính sẵn sàng hiển thị** | 100% 4 profile hiển thị đúng, đủ | QA Verify E2E Checklist |
| **Thời gian tìm thông tin liên hệ** | < 10 giây từ khi vào trang | Thử nghiệm người dùng (Usability Test) |
| **Tỷ lệ phản hồi API** | 100% request thành công, lỗi xử lý êm | Vitest API Integration Tests |

---

## 2. PHẠM VI SẢN PHẨM (Scope & Prioritization)

### 2.1. Phase 1: MVP - Make The Flow Work (P0)
1. **Hero Section (Team Overview):** Tên nhóm, slogan, giới thiệu tóm tắt và nút CTA điều hướng.
2. **Team Members Grid:** Lưới hiển thị danh thiếp 4 thành viên tương ứng 4 vai trò: `PM`, `BA`, `FE`, `BE`.
3. **Role Filter:** Bộ lọc danh sách theo vai trò (`All`, `PM`, `BA`, `FE`, `BE`).
4. **Member Detail View:** Modal hoặc Slide-over hiển thị đầy đủ: Bio chuyên sâu, số năm kinh nghiệm, các dự án tiêu biểu và link liên hệ (Email, LinkedIn, GitHub, Portfolio).
5. **Backend REST API:** Cung cấp API dữ liệu động `GET /api/team`, `GET /api/members`, `GET /api/members/:id`.
6. **Responsive & Resilience:** Giao diện co giãn chuẩn mobile-first; có Skeleton loading và Error Fallback UI khi API chậm/lỗi.

### 2.2. Phase 2: Optimization & Fast Follow (P1 / P2)
- Form liên hệ gửi thông điệp trực tiếp (Contact Form via Email Webhook).
- Showcase các dự án tiêu biểu chung của toàn team.
- Quản trị viên (Admin Portal) để cập nhật thông tin thành viên mà không cần chỉnh sửa database trực tiếp.

### 2.3. Out of Scope (Không thuộc phạm vi MVP)
- Hệ thống tài khoản người dùng / phân quyền đăng nhập cho khách truy cập.
- Tính năng thanh toán hoặc booking lịch phỏng vấn trực tiếp trên website.

---

## 3. YÊU CẦU CHỨC NĂNG (Functional Requirements & Acceptance Criteria)

### 3.1. FR-01: Hero & Team Overview (AC1)
- **Mô tả:** Phần đầu trang hiển thị thương hiệu và định hướng của nhóm.
- **Tiêu chí chấp nhận (AC):**
  - [ ] Hiển thị tên team, slogan và đoạn giới thiệu (tối đa 3 câu).
  - [ ] Nút CTA "Khám phá thành viên" tự động cuộn mượt (smooth scroll) xuống khu vực danh sách thành viên.

### 3.2. FR-02: Danh sách 4 Thành viên & Thẻ tóm tắt (AC2)
- **Mô tả:** Lưới hiển thị đầy đủ 4 thành viên.
- **Tiêu chí chấp nhận (AC):**
  - [ ] Hiển thị chính xác 4 thẻ thành viên với các vai trò: `PM`, `BA`, `FE`, `BE`.
  - [ ] Mỗi thẻ gồm: Ảnh đại diện (Avatar), Họ tên, Tên vai trò (Role badge), Đoạn bio ngắn (dưới 120 ký tự), Danh sách 3-5 kỹ năng chính (Tags).
  - [ ] Có nút hoặc hỗ trợ bấm vào thẻ để mở cửa sổ xem chi tiết.

### 3.3. FR-03: Bộ lọc theo vai trò (Role Filter - AC3)
- **Mô tả:** Cho phép khách lọc xem thành viên theo từng mảng chuyên môn.
- **Tiêu chí chấp nhận (AC):**
  - [ ] Các tùy chọn lọc: `Tất cả (All)`, `Product Manager (PM)`, `Business Analyst (BA)`, `Frontend (FE)`, `Backend (BE)`.
  - [ ] Khi chọn một vai trò, chỉ hiển thị thành viên tương ứng. Khi chọn `All`, hiển thị đủ 4 thành viên.
  - [ ] Hiển thị trạng thái active rõ ràng trên nút lọc đang được chọn.

### 3.4. FR-04: Xem hồ sơ chi tiết (Member Detail Modal - AC2 mở rộng)
- **Mô tả:** Xem chi tiết năng lực và cách thức kết nối với từng thành viên.
- **Tiêu chí chấp nhận (AC):**
  - [ ] Hiển thị trong Modal hoặc Offcanvas dễ đóng (nút Close, phím ESC hoặc click ngoài backdrop).
  - [ ] Nội dung chi tiết: Toàn bộ thông tin tóm tắt + Bio đầy đủ + Số năm kinh nghiệm + Danh sách dự án tiêu biểu kèm Tech Stack + Icon/Link: Email, LinkedIn, GitHub.

### 3.5. FR-05: Dữ liệu động từ Backend API (AC4)
- **Mô tả:** Tách biệt hoàn toàn tầng dữ liệu và giao diện.
- **Tiêu chí chấp nhận (AC):**
  - [ ] Frontend gọi `GET /api/members` để lấy danh sách.
  - [ ] Trong thời gian chờ (latency), hiển thị Skeleton card hoặc Loading Spinner, layout không giật nảy.
  - [ ] Khi API trả mã lỗi 5xx/4xx hoặc mất kết nối mạng, hiển thị Empty/Error State thân thiện cùng nút "Thử lại" (Retry).

### 3.6. FR-06: Tương thích thiết bị (Responsive Design - AC5)
- **Mô tả:** Trải nghiệm tối ưu trên mọi kích cỡ màn hình.
- **Tiêu chí chấp nhận (AC):**
  - [ ] Desktop (>= 1024px): Bố cục lưới 4 cột (hoặc 2x2 cân đối).
  - [ ] Tablet (768px - 1023px): Bố cục lưới 2 cột.
  - [ ] Mobile (< 768px): Bố cục 1 cột dọc, khoảng cách chạm (touch target) tối thiểu 44px.

---

## 4. THIẾT KẾ KIẾN TRÚC & HỢP ĐỒNG KỸ THUẬT (Technical Architecture & Contracts)

### 4.1. Kiến trúc phân tầng
- **Tầng Client (Frontend):** React (Vite) + TypeScript + TailwindCSS.
- **Tầng Server (Backend):** Node.js + Express.js (hoặc Vite SSR/API middleware) + TypeScript.
- **Tầng Dữ liệu:** Database SQLite (dùng `node:sqlite` tích hợp) hoặc Seed JSON file chuẩn cấu trúc.

### 4.2. Đặc tả API (API Specification)
#### Endpoint 1: `GET /api/team`
- **Mục đích:** Lấy thông tin tổng quan giới thiệu team.
- **Response 200 OK:**
  ```json
  {
    "teamName": "Agile Innovators",
    "slogan": "Chuyển giao giải pháp phần mềm thực chiến với tốc độ cao",
    "description": "Đội ngũ 4 chuyên gia gắn kết, bao phủ trọn vẹn vòng đời phát triển từ ý tưởng, phân tích, thiết kế giao diện đến hạ tầng backend.",
    "foundedYear": 2026
  }
  ```

#### Endpoint 2: `GET /api/members`
- **Query params:** `?role=PM` (tùy chọn)
- **Response 200 OK:**
  ```json
  [
    {
      "id": "mem-01",
      "name": "Nguyễn Văn A",
      "role": "PM",
      "roleTitle": "Product Manager",
      "avatarUrl": "/avatars/pm.jpg",
      "shortBio": "5 năm kinh nghiệm dẫn dắt sản phẩm Agile, định hình roadmap và tối ưu quy trình phân phối.",
      "skills": ["Scrum", "Roadmapping", "Risk Management", "Data Analytics"]
    }
  ]
  ```

#### Endpoint 3: `GET /api/members/:id`
- **Response 200 OK:**
  ```json
  {
    "id": "mem-01",
    "name": "Nguyễn Văn A",
    "role": "PM",
    "roleTitle": "Product Manager",
    "avatarUrl": "/avatars/pm.jpg",
    "shortBio": "5 năm kinh nghiệm dẫn dắt sản phẩm Agile...",
    "fullBio": "Chuyên gia quản lý sản phẩm với kinh nghiệm phụ trách hơn 10 dự án chuyển đổi số quy mô doanh nghiệp...",
    "experienceYears": 5,
    "skills": ["Scrum", "Roadmapping", "Risk Management", "Data Analytics"],
    "projects": [
      {
        "title": "Hệ thống quản lý logistics đa kênh",
        "role": "Lead PM",
        "techStack": ["Agile", "Jira", "Microservices"]
      }
    ],
    "contacts": {
      "email": "pm@team.dev",
      "linkedin": "https://linkedin.com/in/pm-sample",
      "github": "https://github.com/pm-sample"
    }
  }
  ```

---

## 5. PHÂN RÃ CÔNG VIỆC THEO 4 VAI TRÒ (WBS & RACI Matrix)

| Mã Task | Tên Công Việc | Vai trò chịu trách nhiệm | Deliverable | Blocked By |
| :--- | :--- | :---: | :--- | :--- |
| **#TK-01** | **[BA]** Hoàn thiện hồ sơ dữ liệu 4 thành viên & Bộ tiêu chí AC | **BA** | `data/members.seed.json` | None |
| **#TK-02** | **[BE]** Xây dựng REST API (Team & Members) & Unit Tests | **BE** | Router `api/members.ts` + Test suite | #TK-01 |
| **#TK-03** | **[FE]** Dựng Hero Section & Layout Shell Responsive | **FE** | `HeroSection.tsx`, `Layout.tsx` | None |
| **#TK-04** | **[FE]** Dựng Member Grid, Card Component & Role Filter | **FE** | `MemberGrid.tsx`, `RoleFilter.tsx` | #TK-01 |
| **#TK-05** | **[FE]** Dựng Modal chi tiết thành viên & Trạng thái Loading/Error | **FE** | `MemberDetailModal.tsx`, ErrorBoundary | #TK-02, #TK-04 |
| **#TK-06** | **[PM]** Tích hợp E2E, Verify 5 tiêu chí AC & Bàn giao Sprint 1 | **PM** | Test run report + Demo release | #TK-05 |

---

## 6. SPRINT 1 UMBRELLA ISSUE TEMPLATE (GitHub Project Tracker)

```markdown
Title: [Sprint 1] MVP Website Giới thiệu Team (PM, BA, FE, BE)
Labels: sprint, epic, phase-1-flow

## 1. Goal
Hoàn thành luồng trải nghiệm MVP cho website giới thiệu team: Xem tổng quan, lọc 4 thành viên theo vai trò, xem chi tiết từng người và kết nối qua thông tin liên hệ. Dữ liệu chạy hoàn toàn qua Backend API.

## 2. Phase 1 — Make the flow work (Sprint Backlog)
- [ ] #1 [BA] Hoàn thiện hồ sơ mẫu 4 thành viên & Đặc tả kiểm thử dữ liệu (Blocked by: none)
- [ ] #2 [BE] Thiết kế Model & Cung cấp API GET /api/team, GET /api/members (Blocked by: #1)
- [ ] #3 [FE] Xây dựng Hero Section & Layout Shell (Blocked by: none)
- [ ] #4 [FE] Xây dựng Member Cards Grid & Bộ lọc Role Filter (Blocked by: #1)
- [ ] #5 [FE] Xây dựng Modal xem chi tiết thành viên & State Loading/Error (Blocked by: #2, #4)
- [ ] #6 [PM] Tích hợp E2E, nghiệm thu 5 tiêu chí Acceptance Criteria (Blocked by: #5)

## 3. Critical Path
#1 (BA Seed) → #2 (BE API) → #5 (FE Integration) → #6 (PM Verification)

## 4. Definition of Done (DoD)
- 100% các tiêu chí AC1 đến AC5 được kiểm thử tự động hoặc kiểm thử giao diện thành công.
- API chạy ổn định, không lỗi console trên trình duyệt.
- Responsive mượt mà trên Desktop và Mobile.
```

---

## 7. DECIDED (CÁC QUYẾT ĐỊNH ĐÃ CHỐT TỪ STAKEHOLDER)

Các câu hỏi mở trong giai đoạn phân tích đã được Stakeholder (`kythu06`) xác nhận chính thức:

| ID | Câu hỏi | Quyết định chính thức (Decided) | Ảnh hưởng tới Scope MVP |
| :--- | :--- | :--- | :--- |
| **Q1** | Kênh liên hệ trực tiếp trên Website | Hiển thị trực tiếp Gmail: `nguyenlekythu3229@gmail.com` | Không xây dựng form gửi tin nhắn trực tiếp ở MVP; gắn nút/link `mailto:nguyenlekythu3229@gmail.com` trên CTA/Footer và trong Modal hồ sơ. |
| **Q2** | Dự án tiêu biểu của Team | Lấy chính dự án **Profile Website Giới thiệu Team** | Sử dụng dự án Website Giới thiệu Team làm dự án tiêu biểu trong seed data của 4 thành viên. |
| **Q3** | Quản lý & cập nhật dữ liệu thành viên | Dựa vào project để tạo **dữ liệu mẫu (Seed Data)** | Không xây dựng trang Admin ở MVP; dữ liệu được nạp từ file seed chuẩn `team.seed.json` qua Backend API. |

