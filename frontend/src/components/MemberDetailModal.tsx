import React, { useEffect } from "react";
import type { MemberDetail } from "../types";

interface MemberDetailModalProps {
  member: MemberDetail | null;
  loading: boolean;
  error: string | null;
  onClose: () => void;
}

export const MemberDetailModal: React.FC<MemberDetailModalProps> = ({
  member,
  loading,
  error,
  onClose,
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Hồ sơ chi tiết thành viên"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          aria-label="Đóng cửa sổ"
          onClick={onClose}
        >
          ×
        </button>

        {loading && <p style={{ color: "var(--text-secondary)" }}>Đang tải hồ sơ chi tiết...</p>}

        {error && !loading && (
          <div className="error-box" style={{ margin: "12px 0" }}>
            <h4 className="error-title">Không thể tải hồ sơ</h4>
            <p className="error-msg">{error}</p>
          </div>
        )}

        {member && !loading && (
          <>
            <div className="modal-header">
              <img
                src={member.avatarUrl}
                alt={member.name}
                className="modal-avatar"
              />
              <div>
                <h2 style={{ margin: "0 0 6px", fontSize: "1.4rem" }}>{member.name}</h2>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <span className={`role-badge role-${member.role}`}>{member.role}</span>
                  <span style={{ color: "var(--text-secondary)", fontSize: "0.92rem" }}>
                    {member.roleTitle} · {member.experienceYears} năm kinh nghiệm
                  </span>
                </div>
              </div>
            </div>

            <p style={{ color: "#cbd5e1", margin: 0 }}>{member.fullBio}</p>

            <div className="modal-section">
              <h4>Kỹ năng chuyên môn</h4>
              <div className="skills-list">
                {member.skills.map((s) => (
                  <span key={s} className="skill-tag">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="modal-section">
              <h4>Dự án tiêu biểu</h4>
              {member.projects.map((p) => (
                <div key={p.title} className="project-card">
                  <h5>{p.title}</h5>
                  <div style={{ fontSize: "0.85rem", color: "#a5b4fc", marginBottom: 6 }}>
                    Vai trò: {p.role}
                  </div>
                  <p style={{ margin: "0 0 8px", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                    {p.description}
                  </p>
                  <div className="skills-list">
                    {p.techStack.map((t) => (
                      <span key={t} className="skill-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="modal-section">
              <h4>Thông tin liên hệ</h4>
              <div className="contact-links">
                <a href={`mailto:${member.contacts.email}`} className="contact-chip">
                  ✉ {member.contacts.email}
                </a>
                {member.contacts.github && (
                  <a
                    href={member.contacts.github}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-chip"
                  >
                    GitHub
                  </a>
                )}
                {member.contacts.linkedin && (
                  <a
                    href={member.contacts.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-chip"
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
