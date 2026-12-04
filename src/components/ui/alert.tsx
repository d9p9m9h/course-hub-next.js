import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const alertVariants = cva(
  "relative w-full rounded-lg border p-4 text-sm [&>svg~*]:pl-7 [&>svg]:absolute [&>svg]:top-4 [&>svg]:left-4 [&>svg]:size-4",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground border-border",
        info: "border-sky-500/30 bg-sky-500/5 text-foreground [&>svg]:text-sky-600 dark:[&>svg]:text-sky-400",
        tip: "border-emerald-500/30 bg-emerald-500/5 text-foreground [&>svg]:text-emerald-600 dark:[&>svg]:text-emerald-400",
        warning:
          "border-amber-500/35 bg-amber-500/5 text-foreground [&>svg]:text-amber-600 dark:[&>svg]:text-amber-400",
        exercise:
          "border-primary/30 bg-primary/5 text-foreground [&>svg]:text-primary",
        destructive:
          "border-destructive/40 bg-destructive/5 text-foreground [&>svg]:text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface AlertProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {}

export function Alert({ className, variant, ...props }: AlertProps) {
  return (
    <div
      role="region"
      data-slot="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  );
}

export function AlertTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h4
      data-slot="alert-title"
      className={cn("mb-1.5 text-sm leading-none font-semibold", className)}
      {...props}
    />
  );
}

export function AlertDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="alert-description"
      className={cn("text-sm leading-relaxed [&_p:last-child]:mb-0", className)}
      {...props}
    />
  );
}
