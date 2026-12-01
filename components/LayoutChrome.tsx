"use client";

import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import MobileBlock from "@/components/MobileBlock";
import { usePreviousRoute } from "@/contexts/usePreviousRoute";

export default function LayoutChrome({
  children,
  header,
  aside,
}: {
  children: ReactNode;
  header: ReactNode;
  aside: ReactNode;
}) {
  const pathname = usePathname();
  let isTournamentPage = /\/tournaments\/[^/]+/.test(pathname);

  if (pathname.endsWith("/summary")) isTournamentPage = false;

  // Tournament pages are not tracked as previous route
  usePreviousRoute(!isTournamentPage);

  if (isTournamentPage) {
    return <MobileBlock>{children}</MobileBlock>;
  }

  return (
    <MobileBlock>
      <div className="flex flex-col h-screen overflow-hidden">
        {header}
        <div className="flex flex-1 min-h-0">
          {aside}
          <main className="flex-1 overflow-y-auto bg-zinc-100 dark:bg-zinc-900 p-8">
            {children}
          </main>
        </div>
      </div>
    </MobileBlock>
  );
}
