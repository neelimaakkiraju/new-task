import React from "react";
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" };
export const Button: React.FC<Props> = React.memo(({ variant = "primary", children, ...rest }) => {
  const base = "px-3 py-1 rounded text-sm";
  const cls = variant === "primary" ? `${base} bg-blue-600 text-white` : `${base} border`;
  return (
    <button className={cls + " disabled:opacity-50"} {...rest}>
      {children}
    </button>
  );
});
