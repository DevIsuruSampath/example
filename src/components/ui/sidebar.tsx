"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const SIDEBAR_COOKIE_NAME = "sidebar:state";
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 30;
const SIDEBAR_KEYBOARD_SHORTCUT = "b";

type SidebarContextValue = {
  open: boolean;
  setOpen: (next: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (next: boolean) => void;
  toggleSidebar: () => void;
  isMobile: boolean;
};

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

function useIsMobile(breakpoint = 1024): boolean {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const query = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);

    const handleChange = (event: MediaQueryListEvent): void => {
      setIsMobile(event.matches);
    };

    setIsMobile(query.matches);
    query.addEventListener("change", handleChange);

    return () => query.removeEventListener("change", handleChange);
  }, [breakpoint]);

  return isMobile;
}

export function useSidebar(): SidebarContextValue {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within SidebarProvider");
  }
  return context;
}

interface SidebarProviderProps {
  readonly defaultOpen?: boolean;
  readonly children: React.ReactNode;
}

export function SidebarProvider({
  defaultOpen = true,
  children
}: SidebarProviderProps): React.JSX.Element {
  const isMobile = useIsMobile();
  const [open, setOpenState] = React.useState<boolean>(defaultOpen);
  const [mobileOpen, setMobileOpen] = React.useState<boolean>(false);

  const setOpen = React.useCallback((next: boolean): void => {
    setOpenState(next);
    document.cookie = `${SIDEBAR_COOKIE_NAME}=${String(next)}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}; samesite=lax`;
  }, []);

  const toggleSidebar = React.useCallback((): void => {
    if (isMobile) {
      setMobileOpen((prev) => !prev);
      return;
    }
    setOpen(!open);
  }, [isMobile, open, setOpen]);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      const isHotKey = event.key.toLowerCase() === SIDEBAR_KEYBOARD_SHORTCUT;
      if (!isHotKey) {
        return;
      }
      if (!(event.metaKey || event.ctrlKey)) {
        return;
      }

      event.preventDefault();
      toggleSidebar();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleSidebar]);

  const value = React.useMemo<SidebarContextValue>(
    () => ({
      open,
      setOpen,
      mobileOpen,
      setMobileOpen,
      toggleSidebar,
      isMobile
    }),
    [open, setOpen, mobileOpen, toggleSidebar, isMobile]
  );

  return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>;
}

interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  readonly children: React.ReactNode;
}

export function Sidebar({ className, children, ...props }: SidebarProps): React.JSX.Element {
  const { open, isMobile, mobileOpen, setMobileOpen } = useSidebar();

  if (isMobile) {
    return (
      <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-40 bg-black/40" />
          <Dialog.Content
            className={cn(
              "fixed inset-y-0 left-0 z-50 w-72 overflow-y-auto border-r border-sidebar-border bg-sidebar p-3 outline-none",
              className
            )}
            {...props}
          >
            <Dialog.Title className="sr-only">Navigation</Dialog.Title>
            {children}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    );
  }

  return (
    <aside
      data-state={open ? "expanded" : "collapsed"}
      className={cn(
        "group/sidebar h-screen shrink-0 border-r border-sidebar-border bg-sidebar transition-[width] duration-200",
        open ? "w-[270px]" : "w-[86px]",
        className
      )}
      {...props}
    >
      {children}
    </aside>
  );
}

interface SidebarSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  readonly children: React.ReactNode;
}

export function SidebarHeader({ className, children, ...props }: SidebarSectionProps): React.JSX.Element {
  return (
    <div className={cn("p-2", className)} {...props}>
      {children}
    </div>
  );
}

export function SidebarContent({ className, children, ...props }: SidebarSectionProps): React.JSX.Element {
  return (
    <div className={cn("flex flex-1 flex-col gap-2 p-2", className)} {...props}>
      {children}
    </div>
  );
}

export function SidebarFooter({ className, children, ...props }: SidebarSectionProps): React.JSX.Element {
  return (
    <div className={cn("mt-auto p-2", className)} {...props}>
      {children}
    </div>
  );
}

interface SidebarInsetProps extends React.HTMLAttributes<HTMLElement> {
  readonly children: React.ReactNode;
}

export function SidebarInset({ className, children, ...props }: SidebarInsetProps): React.JSX.Element {
  return (
    <main className={cn("flex min-h-screen min-w-0 flex-1 flex-col", className)} {...props}>
      {children}
    </main>
  );
}

interface SidebarTriggerProps extends React.ComponentProps<typeof Button> {
  readonly className?: string;
}

export function SidebarTrigger({ className, ...props }: SidebarTriggerProps): React.JSX.Element {
  const { toggleSidebar, open, isMobile } = useSidebar();

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      aria-label="Toggle sidebar"
      className={className}
      onClick={toggleSidebar}
      {...props}
    >
      {isMobile || open ? <PanelLeftClose className="size-4" /> : <PanelLeftOpen className="size-4" />}
    </Button>
  );
}
