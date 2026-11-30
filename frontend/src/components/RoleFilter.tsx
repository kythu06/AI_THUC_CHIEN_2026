import React from "react";
import type { RoleType } from "../types";

export type FilterOption = "All" | RoleType;

interface RoleFilterProps {
  selected: FilterOption;
  onSelect: (role: FilterOption) => void;
}

const OPTIONS: { value: FilterOption; label: string }[] = [
  { value: "All", label: "Tất cả (All)" },
  { value: "PM", label: "PM" },
  { value: "BA", label: "BA" },
  { value: "FE", label: "FE" },
  { value: "BE", label: "BE" },
];

export const RoleFilter: React.FC<RoleFilterProps> = ({ selected, onSelect }) => {
  return (
    <div className="filter-bar" role="group" aria-label="Lọc thành viên theo vai trò">
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className={`filter-btn ${selected === opt.value ? "active" : ""}`}
          aria-pressed={selected === opt.value}
          onClick={() => onSelect(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
};
