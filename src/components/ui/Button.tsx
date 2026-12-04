import { cn } from "@/lib/cn";

export type ButtonVariant = "solid" | "outline" | "light" | "ghost-light";

const variants: Record<ButtonVariant, string> = {
  // Moss on linen: 9.5:1
  solid: "bg-moss-900 text-linen-50 hover:bg-moss-900/90 focus-visible:outline-moss-900",
  outline:
    "border border-moss-900 text-moss-900 hover:bg-moss-900 hover:text-linen-50 focus-visible:outline-moss-900",
  // For photography and sage grounds
  light: "bg-linen-50 text-moss-900 hover:bg-white focus-visible:outline-linen-50",
  "ghost-light":
    "border border-line-on-brand text-linen-50 hover:bg-linen-50 hover:text-moss-900 focus-visible:outline-linen-50",
};

export const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 px-7 text-[0.95rem] font-medium tracking-wide transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-wait disabled:opacity-70";

export function buttonClasses(variant: ButtonVariant = "solid", className?: string) {
  return cn(buttonBase, variants[variant], className);
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant };

export function Button({ variant = "solid", className, type = "button", ...rest }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, className)} {...rest} />;
}
