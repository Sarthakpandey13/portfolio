import * as React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {}

/**
 * "LIVE" badge with a pulsing dot — marks a project that is in production.
 */
export const LiveBadge = ({ className = "", children = "Live", ...props }: BadgeProps) => (
  <span className={`badge-live ${className}`.trim()} {...props}>
    <span className="badge-live-dot" aria-hidden />
    {children}
  </span>
);

/**
 * Quiet, neutral badge — e.g. "Private Project".
 */
export const MutedBadge = ({ className = "", ...props }: BadgeProps) => (
  <span className={`badge-muted ${className}`.trim()} {...props} />
);

/**
 * "Open to work" availability pill with a pulsing dot.
 */
export const AvailabilityBadge = ({
  className = "",
  children = "Open to work",
  ...props
}: BadgeProps) => (
  <span className={`availability-badge ${className}`.trim()} {...props}>
    <span className="availability-dot" aria-hidden />
    {children}
  </span>
);
