function Button({ children, href, variant = "primary" }) {
  const base =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300";

  const styles = {
    primary:
      "bg-[#C9A96E] text-black hover:bg-white hover:scale-105",
    outline:
      "border border-white/40 text-white hover:bg-white hover:text-black",
  };

  if (href) {
    return (
      <a href={href} className={`${base} ${styles[variant]}`}>
        {children}
      </a>
    );
  }

  return (
    <button className={`${base} ${styles[variant]}`}>
      {children}
    </button>
  );
}

export default Button;