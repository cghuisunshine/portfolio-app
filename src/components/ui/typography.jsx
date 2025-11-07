import { cn } from "@/lib/utils";

export function TypographyH1({ className, ...props }) {
  return (
    <h1
      className={cn(
        "scroll-m-20 text-4xl font-bold tracking-tight sm:text-5xl",
        className,
      )}
      {...props}
    />
  );
}

export function TypographyH2({ className, ...props }) {
  return (
    <h2
      className={cn(
        "scroll-m-20 pb-2 text-3xl font-semibold tracking-tight first:mt-0",
        className,
      )}
      {...props}
    />
  );
}

export function TypographyLead({ className, ...props }) {
  return (
    <p
      className={cn("text-xl text-muted-foreground", className)}
      {...props}
    />
  );
}

export function TypographyMuted({ className, ...props }) {
  return (
    <p
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export function TypographySmall({ className, ...props }) {
  return (
    <p
      className={cn("text-sm font-medium leading-none", className)}
      {...props}
    />
  );
}
