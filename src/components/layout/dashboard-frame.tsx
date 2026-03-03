"use client";

import { BarChart3, Home, Moon, Settings, Sun, Users } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { CommandPalette } from "@/components/ui/command-palette";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
  useSidebar
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

interface DashboardFrameProps {
  readonly children: React.ReactNode;
  readonly defaultSidebarOpen: boolean;
}

type NavItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
};

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/", icon: Home },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Users", href: "/users", icon: Users },
  { label: "Settings", href: "/settings", icon: Settings }
];

function SidebarNavigation(): React.JSX.Element {
  const pathname = usePathname();
  const { open, isMobile, setMobileOpen } = useSidebar();

  const showLabels = open || isMobile;

  return (
    <>
      <SidebarHeader>
        <div className="rounded-lg border border-sidebar-border bg-sidebar-accent p-2">
          <div className="flex items-center gap-3">
            <div className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground font-semibold">
              EX
            </div>
            {showLabels ? (
              <div>
                <p className="text-sm font-semibold leading-none">Example Admin</p>
                <p className="text-xs text-muted-foreground">SaaS Dashboard</p>
              </div>
            ) : null}
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <p className="px-2 pb-1 text-xs uppercase tracking-wide text-muted-foreground">
          {showLabels ? "Navigation" : ""}
        </p>
        <nav className="space-y-1">
          {navItems.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => {
                  if (isMobile) {
                    setMobileOpen(false);
                  }
                }}
                className={cn(
                  "flex items-center gap-3 rounded-lg border px-3 py-2.5 text-sm transition",
                  "border-transparent hover:border-sidebar-border hover:bg-sidebar-accent",
                  active && "border-sidebar-border bg-sidebar-accent text-primary",
                  !showLabels && "justify-center px-2"
                )}
              >
                <Icon className="size-4 shrink-0" />
                {showLabels ? <span>{item.label}</span> : null}
              </Link>
            );
          })}
        </nav>
      </SidebarContent>

      <SidebarFooter>
        <div className="rounded-lg border border-sidebar-border bg-sidebar-accent p-3 text-xs text-muted-foreground">
          {showLabels ? "⌘/Ctrl + B toggles sidebar" : "⌘B"}
        </div>
      </SidebarFooter>
    </>
  );
}

export function DashboardFrame({
  children,
  defaultSidebarOpen
}: DashboardFrameProps): React.JSX.Element {
  const { setTheme, resolvedTheme } = useTheme();

  return (
    <SidebarProvider defaultOpen={defaultSidebarOpen}>
      <div className="flex min-h-screen w-full bg-background">
        <Sidebar>
          <SidebarNavigation />
        </Sidebar>

        <SidebarInset>
          <header className="sticky top-0 z-20 flex h-16 items-center gap-2 border-b bg-background/90 px-4 backdrop-blur">
            <SidebarTrigger />
            <div className="ml-auto flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                aria-label="Toggle color mode"
              >
                {resolvedTheme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
              </Button>
            </div>
          </header>
          <div className="container py-6">{children}</div>
        </SidebarInset>
      </div>
      <CommandPalette />
    </SidebarProvider>
  );
}
