import React from "react";

export default function Button({ children, type = "button", className = "", ...props }) {
  return (
    <button
      type={type}
      className={`w-full rounded-xl bg-purple-600 py-3 text-white transition-all duration-100 active:scale-[0.98] active:brightness-90 disabled:opacity-70 ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
