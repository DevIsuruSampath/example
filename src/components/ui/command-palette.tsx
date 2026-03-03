"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import { Bell, CreditCard, LayoutDashboard, Search, Settings, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import * as React from "react";
import { cn } from "@/lib/utils";

export function CommandPalette(): React.JSX.Element {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();

  React.useEffect(() => {
    const handler = (event: KeyboardEvent): void => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const navigate = React.useCallback(
    (path: string) => {
      setOpen(false);
      router.push(path);
    },
    [router]
  );

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-black/35" />
        <Dialog.Content className="fixed left-1/2 top-[16%] z-[80] w-[94vw] max-w-xl -translate-x-1/2 rounded-xl border bg-card p-0 shadow-soft outline-none">
          <Dialog.Title className="sr-only">Command palette</Dialog.Title>
          <Command label="Global command menu" className="rounded-xl">
            <div className="flex items-center gap-2 border-b px-3">
              <Search className="size-4 text-muted-foreground" />
              <Command.Input
                placeholder="Type a command or search..."
                className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>
            <Command.List className="max-h-[320px] overflow-y-auto p-2">
              <Command.Empty className="px-2 py-8 text-center text-sm text-muted-foreground">
                No command found.
              </Command.Empty>
              <Command.Group heading="Navigation" className="text-xs text-muted-foreground">
                <Command.Item
                  onSelect={() => navigate("/")}
                  className={itemClassName}
                >
                  <LayoutDashboard className="size-4" />
                  Dashboard
                </Command.Item>
                <Command.Item className={itemClassName}>
                  <Users className="size-4" />
                  Users
                </Command.Item>
                <Command.Item className={itemClassName}>
                  <Bell className="size-4" />
                  Notifications
                </Command.Item>
              </Command.Group>
              <Command.Separator className="my-2 h-px bg-border" />
              <Command.Group heading="Settings" className="text-xs text-muted-foreground">
                <Command.Item className={itemClassName}>
                  <Settings className="size-4" />
                  Preferences
                </Command.Item>
                <Command.Item className={itemClassName}>
                  <CreditCard className="size-4" />
                  Billing
                </Command.Item>
              </Command.Group>
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

const itemClassName = cn(
  "flex cursor-pointer select-none items-center gap-2 rounded-md px-2 py-2 text-sm outline-none",
  "data-[selected=true]:bg-muted data-[selected=true]:text-foreground"
);
