import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, PERSONAL_INFO } from "../../utils/constants";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="nav-wrap page-wrap" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label={`${PERSONAL_INFO.name} home`}>
          ML<span>.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={`nav-links${isMenuOpen ? " nav-links-open" : ""}`}>
          {NAV_LINKS.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={closeMenu}>{link.label}</a>
          ))}
          <a className="nav-cta" href={`mailto:${PERSONAL_INFO.email}`} onClick={closeMenu}>Let’s talk <span>↗</span></a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
