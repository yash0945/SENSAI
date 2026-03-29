"use client"

import { useEffect, useState } from "react";

export function ThemeProvider({
  children,
  defaultTheme = "dark"
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!document?.documentElement) return;

    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(defaultTheme);

    setMounted(true);
  }, [defaultTheme]);

  if (!mounted) return null;

  return <>{children}</>;
}