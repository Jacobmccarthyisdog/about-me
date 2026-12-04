type LiquidFieldProps = {
  className?: string;
  dark?: boolean;
};

export function LiquidField({ className = "", dark = false }: LiquidFieldProps) {
  return (
    <div
      aria-hidden="true"
      className={`liquid-field${dark ? " liquid-field--dark" : ""} ${className}`.trim()}
    >
      <span className="liquid-shape liquid-shape-a" />
      <span className="liquid-shape liquid-shape-b" />
      <span className="liquid-shape liquid-shape-c" />
    </div>
  );
}
