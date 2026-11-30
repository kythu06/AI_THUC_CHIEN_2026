import React from "react";
import type { MemberSummary } from "../types";

interface MemberCardProps {
  member: MemberSummary;
  onSelect: (id: string) => void;
}

export const MemberCard: React.FC<MemberCardProps> = ({ member, onSelect }) => {
  return (
    <article
      className="member-card"
      data-testid={`member-card-${member.role}`}
      onClick={() => onSelect(member.id)}
    >
      <div>
        <div className="card-top">
          <img
            src={member.avatarUrl}
            alt={`Ảnh đại diện ${member.name}`}
            className="avatar"
            loading="lazy"
          />
          <div className="member-identity">
            <h3 className="member-name">{member.name}</h3>
            <span className={`role-badge role-${member.role}`}>{member.role}</span>
            <div className="role-title-text">{member.roleTitle}</div>
          </div>
        </div>

        <p className="short-bio" style={{ marginTop: 14 }}>
          {member.shortBio}
        </p>

        <div className="skills-list" style={{ marginTop: 14 }}>
          {member.skills.map((skill) => (
            <span key={skill} className="skill-tag">
              {skill}
            </span>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="card-cta"
        onClick={(e) => {
          e.stopPropagation();
          onSelect(member.id);
        }}
      >
        Xem chi tiết
      </button>
    </article>
  );
};
