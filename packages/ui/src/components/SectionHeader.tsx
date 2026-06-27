import * as React from "react";

export interface SectionHeaderProps {
  /** Optional monospace index, e.g. "01". */
  number?: string;
  /** Uppercase eyebrow label, e.g. "About". */
  label: string;
  /** The section heading. Can include inline markup (e.g. a gradient span). */
  title: React.ReactNode;
}

/**
 * The repeated section intro: a faint number, an accent eyebrow label, and a
 * large heading. Keeps every section's header consistent.
 */
export const SectionHeader = ({ number, label, title }: SectionHeaderProps) => (
  <header>
    {number && <p className="section-number">{number}</p>}
    <p className="section-label">{label}</p>
    <h2 className="section-title">{title}</h2>
  </header>
);
