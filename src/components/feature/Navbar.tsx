import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "@/hooks/useLanguage";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { lang, t, toggleLang } = useLanguage();
  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.services, href: "/services" },
    { label: t.nav.contact, href: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-background-50 shadow-lg">
      <div className="w-full">
        <div className="flex items-center justify-between h-28 px-4 md:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
            <Link to="/" className="flex items-center cursor-pointer">
              <img
                alt="WJH Custom Trim Cabinets"
                className="h-14 w-auto"
                src="https://storage.readdy-site.link/project_files/367dacd5-a250-4857-ac06-050ce0851d52/2122fc6d-bb12-49ad-ba73-11a9e448a667_compressed_magnific_le-puedes-poner-al-logo-u_J91P6BmOq4-1.webp"
              />
            </Link>

            <nav className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-lg font-bold tracking-wider whitespace-nowrap transition-colors duration-200 ${
                    isActive(link.href)
                      ? "text-primary-500"
                      : "text-foreground-950 hover:text-primary-500"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              {/* Language switcher */}
              <button
                onClick={toggleLang}
                className="hidden md:flex items-center gap-1.5 whitespace-nowrap border border-foreground-400/20 hover:border-primary-500/60 text-foreground-700 hover:text-primary-500 text-sm font-bold px-3 py-2 rounded-full transition-all duration-200 cursor-pointer"
                title={lang === "es" ? "Switch to English" : "Cambiar a Español"}
              >
                <i className="ri-global-line text-base"></i>
                <span>{lang === "es" ? "ES" : "EN"}</span>
              </button>

              <a
                href="https://api.whatsapp.com/send/?phone=14694188649&text&type=phone_number&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:flex items-center gap-2 whitespace-nowrap bg-primary-500 hover:bg-primary-600 text-background-50 text-lg font-bold px-7 py-3.5 rounded-full transition-colors duration-200 cursor-pointer"
              >
                <i className="ri-phone-line text-xl"></i>
                (469) 418-8649
              </a>

              <button
                className="flex items-center justify-center w-12 h-12 rounded-full border border-foreground-400/20 text-foreground-950 hover:text-primary-500 hover:border-primary-500/40 transition-all cursor-pointer"
                aria-label="Owner Portal"
                title="Owner Portal"
              >
                <i className="ri-user-line text-xl"></i>
              </button>

              <button
                className="md:hidden w-10 h-10 flex items-center justify-center cursor-pointer text-foreground-950"
                aria-label="Toggle menu"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                <i className={`text-2xl ${mobileOpen ? "ri-close-line" : "ri-menu-line"}`}></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-background-50 border-t border-background-200/70 px-4 py-6">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileOpen(false)}
                className={`text-base font-bold tracking-wider whitespace-nowrap transition-colors duration-200 ${
                  isActive(link.href)
                    ? "text-primary-500"
                    : "text-foreground-950 hover:text-primary-500"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Language switcher mobile */}
            <button
              onClick={() => { toggleLang(); setMobileOpen(false); }}
              className="flex items-center gap-2 whitespace-nowrap border border-foreground-400/20 hover:border-primary-500/60 text-foreground-700 hover:text-primary-500 font-bold px-5 py-3 rounded-full transition-all duration-200 cursor-pointer w-fit"
            >
              <i className="ri-global-line text-base"></i>
              {lang === "es" ? "Switch to English" : "Cambiar a Español"}
            </button>

            <a
              href="https://api.whatsapp.com/send/?phone=14694188649&text&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 whitespace-nowrap bg-primary-500 hover:bg-primary-600 text-background-50 font-bold px-5 py-3 rounded-full transition-colors duration-200 cursor-pointer mt-2"
            >
              <i className="ri-phone-line text-lg"></i>
              (469) 418-8649
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}