import React, { useCallback, useEffect, useState } from "react";
import type { MemberDetail, MemberSummary, TeamOverview } from "./types";
import { HeroSection } from "./components/HeroSection";
import { MemberCard } from "./components/MemberCard";
import { MemberDetailModal } from "./components/MemberDetailModal";
import { RoleFilter, type FilterOption } from "./components/RoleFilter";

export function App() {
  const [team, setTeam] = useState<TeamOverview | null>(null);
  const [members, setMembers] = useState<MemberSummary[]>([]);
  const [filter, setFilter] = useState<FilterOption>("All");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detail, setDetail] = useState<MemberDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState<boolean>(false);
  const [detailError, setDetailError] = useState<string | null>(null);

  const loadData = useCallback(async (roleFilter: FilterOption) => {
    setLoading(true);
    setError(null);
    try {
      const query = roleFilter === "All" ? "" : `?role=${encodeURIComponent(roleFilter)}`;
      const [teamRes, membersRes] = await Promise.all([
        fetch("/api/team"),
        fetch(`/api/members${query}`),
      ]);

      if (!teamRes.ok || !membersRes.ok) {
        throw new Error("Không thể tải dữ liệu từ máy chủ API.");
      }

      const teamJson = (await teamRes.json()) as TeamOverview;
      const membersJson = (await membersRes.json()) as MemberSummary[];
      setTeam(teamJson);
      setMembers(membersJson);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Đã xảy ra lỗi kết nối API.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData(filter);
  }, [filter, loadData]);

  const handleOpenDetail = async (id: string) => {
    setSelectedId(id);
    setDetail(null);
    setDetailLoading(true);
    setDetailError(null);
    try {
      const res = await fetch(`/api/members/${encodeURIComponent(id)}`);
      if (!res.ok) {
        throw new Error("Không tìm thấy thông tin thành viên.");
      }
      const data = (await res.json()) as MemberDetail;
      setDetail(data);
    } catch (err) {
      setDetailError(err instanceof Error ? err.message : "Lỗi tải hồ sơ.");
    } finally {
      setDetailLoading(false);
    }
  };

  const handleCloseModal = () => {
    setSelectedId(null);
    setDetail(null);
    setDetailError(null);
  };

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#" className="brand">
            <span className="brand-dot" />
            <span>ADLC01 Team</span>
          </a>
          <nav className="header-nav">
            <a href="#team-members" className="nav-link">
              Thành viên
            </a>
            <a href={`mailto:${team?.contactEmail ?? "nguyenlekythu3229@gmail.com"}`} className="nav-link">
              Liên hệ
            </a>
          </nav>
        </div>
      </header>

      <main>
        <HeroSection team={team} loading={loading} />

        <section id="team-members" className="team-section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-title">Đội ngũ nòng cốt</h2>
                <p className="section-subtitle">
                  4 vai trò gắn kết: Product Manager, Business Analyst, Frontend &amp; Backend
                </p>
              </div>
              <RoleFilter selected={filter} onSelect={setFilter} />
            </div>

            {loading && (
              <div className="members-grid" aria-label="Đang tải danh sách thành viên">
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="skeleton-card" />
                ))}
              </div>
            )}

            {error && !loading && (
              <div className="error-box" role="alert">
                <h3 className="error-title">Không thể tải danh sách thành viên</h3>
                <p className="error-msg">{error}</p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => void loadData(filter)}
                >
                  Thử lại
                </button>
              </div>
            )}

            {!loading && !error && (
              <div className="members-grid">
                {members.map((m) => (
                  <MemberCard key={m.id} member={m} onSelect={handleOpenDetail} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p style={{ margin: "0 0 6px" }}>
            © {team?.foundedYear ?? 2026} {team?.teamName ?? "ADLC01 Team — AI Thực Chiến 2026"}
          </p>
          <p style={{ margin: 0 }}>
            Liên hệ hợp tác:{" "}
            <a
              href={`mailto:${team?.contactEmail ?? "nguyenlekythu3229@gmail.com"}`}
              className="footer-email"
            >
              {team?.contactEmail ?? "nguyenlekythu3229@gmail.com"}
            </a>
          </p>
        </div>
      </footer>

      {selectedId && (
        <MemberDetailModal
          member={detail}
          loading={detailLoading}
          error={detailError}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
}

export default App;
