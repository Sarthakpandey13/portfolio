import * as React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

/**
 * Surface container with border, rounded corners, and a subtle lift on hover.
 * Use it to group related content (projects, skills, stats).
 */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className = "", ...props }, ref) => (
    <div ref={ref} className={`card ${className}`.trim()} {...props} />
  )
);
Card.displayName = "Card";
