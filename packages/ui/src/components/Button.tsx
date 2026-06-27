import * as React from "react";

export type ButtonVariant = "primary" | "secondary";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style of the button. @default "primary" */
  variant?: ButtonVariant;
}

/**
 * Primary call-to-action button. Two variants — solid accent (`primary`)
 * and outlined (`secondary`). Renders a native `<button>`.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", className = "", type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={`button button-${variant} ${className}`.trim()}
      {...props}
    />
  )
);
Button.displayName = "Button";
