import * as React from "react";

export interface StatCardProps {
  /** The headline figure, e.g. "2+", "1L+". */
  number: React.ReactNode;
  /** Short label under the number, e.g. "Years Experience". */
  label: React.ReactNode;
  /** Optional smaller sub-line, e.g. "in production". */
  sub?: React.ReactNode;
}

/**
 * Centered metric tile: a big accent number, a label, and an optional sub-line.
 * Used in the About section's stat grid.
 */
export const StatCard = ({ number, label, sub }: StatCardProps) => (
  <div className="stat-card">
    <div className="stat-number">{number}</div>
    <div className="stat-label">{label}</div>
    {sub != null && <div className="stat-sub">{sub}</div>}
  </div>
);
