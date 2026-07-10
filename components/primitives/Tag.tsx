type Props = {
  children: React.ReactNode;
  variant?: "default" | "ai";
};

export function Tag({ children, variant = "default" }: Props) {
  return (
    <span className={variant === "ai" ? "ai-tag" : undefined}>{children}</span>
  );
}