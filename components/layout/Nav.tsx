import { navLinks } from "@/lib/data";

export function Nav() {
  return (
    <nav className="nav" aria-label="Primary">
      <a href="#top" className="nav__logo">
        Naman<span className="accent">.</span>
      </a>
      <div className="nav__links">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>
      <a href="#contact" className="nav__cta">
        Let&apos;s talk
      </a>
    </nav>
  );
}