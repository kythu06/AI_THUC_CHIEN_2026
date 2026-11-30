import React from "react";
import type { TeamOverview } from "../types";

interface HeroSectionProps {
  team: TeamOverview | null;
  loading: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ team, loading }) => {
  const email = team?.contactEmail ?? "nguyenlekythu3229@gmail.com";

  return (
    <section className="hero" aria-label="Team Overview">
      <div className="container">
        <div className="hero-badge">
          <span>●</span>
          <span>Thành lập {team?.foundedYear ?? 2026} · Đội ngũ 4 chuyên gia</span>
        </div>

        <h1 className="hero-title">
          {loading && !team ? "ADLC01 Team — AI Thực Chiến 2026" : team?.teamName}
        </h1>

        <p className="hero-slogan">
          {team?.slogan ?? "Chuyển giao sản phẩm phần mềm chuẩn SDLC từ ý tưởng đến triển khai"}
        </p>

        <p className="hero-desc">
          {team?.description ??
            "Đội ngũ 4 thành viên chuyên trách (PM, BA, FE, BE) phối hợp chặt chẽ theo quy trình Agile & Open-SDLC-Skills."}
        </p>

        <div className="hero-actions">
          <a href="#team-members" className="btn btn-primary">
            Khám phá 4 thành viên
          </a>
          <a href={`mailto:${email}`} className="btn btn-secondary">
            Liên hệ: {email}
          </a>
        </div>
      </div>
    </section>
  );
};
