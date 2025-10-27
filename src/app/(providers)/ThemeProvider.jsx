"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

// This provider component wraps the next-themes provider,
// making it a client component compatible with the App Router.
export function ThemeProvider({ children, ...props }) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}