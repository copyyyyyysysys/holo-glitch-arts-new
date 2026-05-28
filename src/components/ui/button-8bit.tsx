import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & { as?: "button" };
type ButtonAsAnchor = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & { as: "a"; href: string };

export type Button8bitProps = ButtonAsButton | ButtonAsAnchor;

const sizes: Record<Size, string> = {
  sm: "px-4 py-2.5 text-[10px]",
  md: "px-6 py-3.5 text-[11px]",
  lg: "px-7 py-4 text-[12px]",
};

const variants: Record<Variant, string> = {
  primary:
    "text-white bg-primary border-primary [box-shadow:4px_4px_0_#7a0000,8px_8px_0_#300000] hover:[box-shadow:2px_2px_0_#7a0000,4px_4px_0_#300000]",
  outline:
    "text-foreground bg-transparent border-primary [box-shadow:4px_4px_0_hsl(var(--primary)/0.5)] hover:bg-primary hover:text-primary-foreground hover:[box-shadow:2px_2px_0_hsl(var(--primary)/0.5)]",
  ghost:
    "text-foreground bg-card border-border [box-shadow:4px_4px_0_hsl(var(--border)),8px_8px_0_hsl(0_0%_0%)] hover:border-primary hover:[box-shadow:2px_2px_0_hsl(var(--border)),4px_4px_0_hsl(0_0%_0%)]",
};

export const Button8bit = React.forwardRef<HTMLElement, Button8bitProps>((props, ref) => {
  const {
    variant = "primary",
    size = "md",
    loading = false,
    iconLeft,
    iconRight,
    className,
    children,
    ...rest
  } = props as CommonProps & Record<string, unknown>;

  const classes = cn(
    "btn8bit relative inline-flex items-center justify-center gap-2 font-pixel uppercase leading-none tracking-[0.08em] border-[3px] cursor-pointer select-none",
    "transition-[transform,box-shadow] duration-150 [transition-timing-function:steps(2)]",
    "hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[6px] active:translate-y-[6px] active:!shadow-none",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    sizes[size],
    variants[variant],
    loading && "pointer-events-none opacity-80",
    className,
  );

  const inner = (
    <>
      {/* ambient glow */}
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-1.5 -z-10 blur-[14px] opacity-50"
        style={{ background: "hsl(var(--primary) / 0.35)" }}
      />
      {loading ? (
        <span className="inline-block w-3 h-3 border-2 border-current border-t-transparent animate-spin" />
      ) : (
        iconLeft && <span className="inline-flex">{iconLeft}</span>
      )}
      <span>{children}</span>
      {!loading && iconRight && <span className="inline-flex">{iconRight}</span>}
    </>
  );

  if ((props as ButtonAsAnchor).as === "a") {
    const { as: _as, ...anchorRest } = rest as { as?: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a ref={ref as React.Ref<HTMLAnchorElement>} className={classes} {...anchorRest}>
        {inner}
      </a>
    );
  }
  const { as: _as, ...btnRest } = rest as { as?: string } & React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} className={classes} {...btnRest}>
      {inner}
    </button>
  );
});
Button8bit.displayName = "Button8bit";

export default Button8bit;
