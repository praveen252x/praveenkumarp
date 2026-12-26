const base =
  "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold font-body transition-all duration-200 active:scale-[0.97]";

const variants = {
  primary:
    "bg-ember-gradient text-ink-950 shadow-glow hover:shadow-[0_0_70px_-12px_rgba(255,106,31,0.7)] hover:-translate-y-0.5",
  ghost:
    "glass-panel text-white hover:border-white/20 hover:bg-white/[0.08] hover:-translate-y-0.5",
};

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  type = "button",
  className = "",
  target,
  rel,
  ...rest
}) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} target={target} rel={rel} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...rest}>
      {children}
    </button>
  );
}
