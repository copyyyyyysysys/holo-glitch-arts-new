import { forwardRef, ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode, useState, MouseEvent } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  glow?: boolean;
  ripple?: boolean;
  iconRight?: ReactNode;
  iconLeft?: ReactNode;
  loading?: boolean;
  children: ReactNode;
  className?: string;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground border border-primary hover:bg-primary/90",
  secondary:
    "bg-transparent text-foreground border border-primary hover:bg-primary hover:text-primary-foreground",
  ghost:
    "bg-transparent text-foreground border border-border hover:border-primary hover:text-primary",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2.5 text-[10px]",
  md: "px-6 py-4 text-xs",
  lg: "px-8 py-5 text-sm",
};

const baseClasses =
  "group relative inline-flex items-center justify-center gap-3 font-display uppercase tracking-[0.2em] overflow-hidden " +
  "transition-all duration-[400ms] [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] " +
  "hover:scale-[1.04] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

interface Ripple { id: number; x: number; y: number; size: number; }

function useRipples(enabled: boolean) {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const onClick = (e: MouseEvent<HTMLElement>) => {
    if (!enabled) return;
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.6;
    const ripple: Ripple = {
      id: Date.now() + Math.random(),
      x: e.clientX - rect.left - size / 2,
      y: e.clientY - rect.top - size / 2,
      size,
    };
    setRipples((r) => [...r, ripple]);
    setTimeout(() => setRipples((r) => r.filter((x) => x.id !== ripple.id)), 700);
  };
  const node = (
    <span aria-hidden className="absolute inset-0 pointer-events-none">
      {ripples.map((r) => (
        <span
          key={r.id}
          className="absolute rounded-full bg-foreground/30 animate-pixel-ripple"
          style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
        />
      ))}
    </span>
  );
  return { onClick, node };
}

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { as?: "button" };
type AnchorProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { as: "a" };
type Props = ButtonProps | AnchorProps;

export const PixelButton = forwardRef<HTMLElement, Props>(function PixelButton(
  props,
  ref
) {
  const {
    variant = "primary",
    size = "md",
    glow = true,
    ripple = true,
    iconRight,
    iconLeft,
    loading,
    children,
    className,
    as,
    ...rest
  } = props as BaseProps & { as?: "button" | "a" } & Record<string, unknown>;

  const { onClick: rippleClick, node: rippleNode } = useRipples(ripple);
  const userOnClick = (rest as any).onClick as ((e: MouseEvent<HTMLElement>) => void) | undefined;
  const handleClick = (e: MouseEvent<HTMLElement>) => {
    rippleClick(e);
    userOnClick?.(e);
  };

  const classes = cn(
    baseClasses,
    sizeClasses[size],
    variantClasses[variant],
    glow && variant === "primary" && "shadow-[0_0_0_hsl(var(--primary)/0)] hover:shadow-[0_0_30px_hsl(var(--primary)/0.55),0_0_60px_hsl(var(--primary)/0.25)]",
    glow && variant === "secondary" && "hover:shadow-[0_0_24px_hsl(var(--primary)/0.45)]",
    className
  );

  const inner = (
    <>
      {/* Animated sweep */}
      {variant === "primary" && (
        <span
          aria-hidden
          className="absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-20deg] opacity-0 group-hover:opacity-100 group-hover:translate-x-[300%] transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)]"
        />
      )}
      {/* Pulsing red glow halo on primary */}
      {variant === "primary" && glow && (
        <span
          aria-hidden
          className="absolute -inset-[1px] -z-10 bg-primary/40 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />
      )}
      {iconLeft && <span className="relative">{iconLeft}</span>}
      <span className="relative z-10">{children}</span>
      {iconRight && (
        <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
          {iconRight}
        </span>
      )}
      {rippleNode}
    </>
  );

  if (as === "a") {
    return (
      <a
        ref={ref as any}
        className={classes}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
        onClick={handleClick as any}
      >
        {inner}
      </a>
    );
  }
  return (
    <button
      ref={ref as any}
      className={classes}
      disabled={loading || (rest as any).disabled}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
      onClick={handleClick as any}
    >
      {inner}
    </button>
  );
});

export default PixelButton;
