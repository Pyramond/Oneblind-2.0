import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function usePreviousRoute(enabled: boolean = true) {
  const pathname = usePathname();

  useEffect(() => {
    if (!enabled) return;

    const current = localStorage.getItem("currentRoute");

    if (current && current !== pathname) {
      localStorage.setItem("previousRoute", current);
    }

    localStorage.setItem("currentRoute", pathname);
  }, [enabled, pathname]);
}

export function getPreviousRoute(): string | null {
  return localStorage.getItem("previousRoute");
}
