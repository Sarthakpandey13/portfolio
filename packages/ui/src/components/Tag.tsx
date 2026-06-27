import * as React from "react";

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {}

/**
 * Small monospace pill for tech-stack labels and keywords
 * (e.g. "Node.js", "React Native", "AWS").
 */
export const Tag = React.forwardRef<HTMLSpanElement, TagProps>(
  ({ className = "", ...props }, ref) => (
    <span ref={ref} className={`tag ${className}`.trim()} {...props} />
  )
);
Tag.displayName = "Tag";
