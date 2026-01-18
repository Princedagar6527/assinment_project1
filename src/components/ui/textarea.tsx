import * as React from "react";

export function Textarea({ className = "", ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={`w-full px-3 py-2 rounded-xl border outline-none focus:ring-2 focus:ring-black ${className}`}
      {...props}
    />
  );
}
