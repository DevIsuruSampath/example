import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  readonly children: React.ReactNode;
}

export function Card({ className, children, ...props }: CardProps): React.JSX.Element {
  return (
    <div
      className={cn("rounded-lg border bg-card text-card-foreground shadow-soft", className)}
      {...props}
    >
      {children}
    </div>
  );
}
