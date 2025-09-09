import React from "react";
import { type Filter } from "../types/todo";

interface Props {
  value: Filter;
  onChange: (f: Filter) => void;
}

const items: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "completed", label: "Completed" },
];

export const FilterBar: React.FC<Props> = ({ value, onChange }) => {
  return (
    <div className="filter">
      {items.map((i) => (
        <button
          key={i.key}
          className={`filter__btn ${value === i.key ? "is-active" : ""}`}
          onClick={() => onChange(i.key)}
          aria-pressed={value === i.key}
        >
          {i.label}
        </button>
      ))}
    </div>
  );
};
