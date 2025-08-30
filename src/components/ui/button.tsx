import * as React from "react";

export function Button({ children, className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`bg-purple-600 hover:bg-purple-700 text-white font-medium px-4 py-2 rounded-xl transition ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}