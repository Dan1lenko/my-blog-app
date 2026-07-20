"use client";

import { Calendar, Eye, ArrowUp, ArrowDown } from "lucide-react";
import type { SortField, SortOrder } from "@/store/blogStore";

interface SortControlsProps {
  sortBy: SortField;
  sortOrder: SortOrder;
  onSortByChange: (field: SortField) => void;
  onToggleOrder: () => void;
}

export default function SortControls({
  sortBy,
  sortOrder,
  onSortByChange,
  onToggleOrder,
}: SortControlsProps) {
  const fields: Array<{ value: SortField; label: string; icon: React.ReactNode }> = [
    { value: "date", label: "Date", icon: <Calendar className="h-3.5 w-3.5" /> },
    { value: "views", label: "Views", icon: <Eye className="h-3.5 w-3.5" /> },
  ];

  const OrderIcon = sortOrder === "asc" ? ArrowUp : ArrowDown;

  return (
    <div className="flex items-center gap-1.5">
      {fields.map((field) => (
        <button
          key={field.value}
          onClick={() => {
            if (sortBy === field.value) {
              onToggleOrder();
            } else {
              onSortByChange(field.value);
            }
          }}
          className={`
            inline-flex items-center gap-1.5 px-3 py-1.5
            text-xs font-medium rounded-full border transition-all duration-200 cursor-pointer
            ${
              sortBy === field.value
                ? "bg-accent-muted text-accent border-accent/20"
                : "bg-surface-card text-text-secondary border-border-subtle hover:border-border-medium hover:text-text-primary"
            }
          `}
        >
          {field.icon}
          {field.label}
          {sortBy === field.value && <OrderIcon className="h-3 w-3" />}
        </button>
      ))}
    </div>
  );
}
