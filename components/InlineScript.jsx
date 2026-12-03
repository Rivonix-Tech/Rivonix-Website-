"use client";

// Runs on the server-rendered HTML; inert on the client so React doesn't warn
// (pattern from Next.js "Preventing flash before hydration" guide).
export default function InlineScript({ html }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
