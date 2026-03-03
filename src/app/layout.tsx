import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { cookies } from "next/headers";
import { Providers } from "@/app/providers";
import { DashboardFrame } from "@/components/layout/dashboard-frame";
import { SIDEBAR_COOKIE_NAME } from "@/components/ui/sidebar";
import "@/styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: "Example Admin Dashboard",
  description: "Next.js admin dashboard bootstrap with tRPC, TanStack Query, and Tailwind design tokens."
};

interface RootLayoutProps {
  readonly children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps): React.JSX.Element {
  const sidebarCookie = cookies().get(SIDEBAR_COOKIE_NAME)?.value;
  const defaultSidebarOpen = sidebarCookie === undefined ? true : sidebarCookie === "true";

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} min-h-screen bg-background text-foreground`}>
        <Providers>
          <DashboardFrame defaultSidebarOpen={defaultSidebarOpen}>{children}</DashboardFrame>
        </Providers>
      </body>
    </html>
  );
}
