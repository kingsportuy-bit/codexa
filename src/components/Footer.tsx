import Link from "next/link";
import { KodebixLogo } from "./KodebixLogo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <Link href="/" className="footer-logo" aria-label="KODEBIX, volver al inicio">
          <KodebixLogo />
        </Link>
        <p>Productos digitales para operaciones que necesitan orden.</p>
        <div className="footer-links">
          <a href="/politica-de-privacidad">Privacidad</a>
          <a href="/terminos-y-condiciones">Términos</a>
          <a href="/eliminacion-de-datos">Eliminar datos</a>
        </div>
        <small>© 2026 KODEBIX · kodebix.com</small>
      </div>
    </footer>
  );
}
