"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { KodebixLogo } from "./KodebixLogo";
import { useChatWidget } from "./ChatWidget";
import { MotionToggle } from "./MotionMode";

const links = [
  ["Productos", "/#productos"],
  ["Cómo pensamos", "/#enfoque"],
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { open: openContact } = useChatWidget();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`site-nav ${scrolled ? "is-scrolled" : ""}`} aria-label="Navegación principal">
      <div className="nav-shell">
        <Link href="/" className="nav-logo" aria-label="KODEBIX, volver al inicio">
          <KodebixLogo />
        </Link>

        <div className="nav-links">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          <button type="button" onClick={openContact}>Contacto</button>
          <MotionToggle compact />
        </div>

        <button
          type="button"
          className="nav-toggle"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div id="mobile-navigation" className="mobile-navigation">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <button type="button" onClick={() => { setOpen(false); openContact(); }}>Contacto</button>
          <MotionToggle />
        </div>
      )}
    </nav>
  );
}
