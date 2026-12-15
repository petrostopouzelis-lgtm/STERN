import Link from "@/components/Link/Link";
import styles from "./Button.module.css";

/**
 * Pill button (Figma: "pc primary button", "pc secondary button",
 * "mobile primary button", "mobile secondary button").
 *
 * variant
 *   "primary"   brand green, white text; hover = light mint with black text
 *   "light"     white with black text (CTA cards, on dark/gradient backgrounds)
 *   "outline-light" white with brand text (hero "Our Mission" / "Book Consultation")
 *   "emergency" red with white border (top bar)
 * size
 *   "main"      20px desktop / 18px mobile text
 *   "secondary" 18px desktop / 16px mobile text
 *
 * Renders a link when `href` is given, otherwise a <button>.
 */
export default function Button({
  href,
  variant = "primary",
  size = "main",
  fullWidth = false,
  icon,
  children,
  className = "",
  ...props
}) {
  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    fullWidth ? styles.fullWidth : "",
    className,
  ].join(" ");

  const content = (
    <>
      {icon}
      <span className={styles.label}>{children}</span>
    </>
  );

  if (href) {
    const external = /^(https?:|tel:|mailto:)/.test(href);
    if (external) {
      return (
        <a href={href} className={classes} {...props}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
