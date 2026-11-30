"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SITE, getRouteUrl, isExternalUrl } from "@/data/site";
import { Icon } from "@/components/ui/Icon";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const registerHref = getRouteUrl("register");
  const hasLogin = Boolean(SITE.loginUrl);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleNavClick = (href: string, e: React.MouseEvent) => {
    if (href === pathname) {
      e.preventDefault();
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    if (menuOpen) {
      document.getElementById("navbar")?.classList.remove("is-hidden");
      closeBtnRef.current?.focus();
    }
    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1025px)");
    const onMqChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    mq.addEventListener("change", onMqChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onMqChange);
    };
  }, [menuOpen]);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span id="scrollProgress" />
      </div>

      <header id="navbar" className="site-header">
        <nav
          className="wrap flex h-[72px] items-center justify-between gap-4"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className="shrink-0 py-2"
            aria-label="BETWIN home"
            onClick={(e) => handleNavClick("/", e)}
          >
            <Image
              src="/images/betwin-logo-400.webp"
              alt="BETWIN"
              width={160}
              height={40}
              priority
              className="nav-logo h-9 w-auto"
            />
          </Link>

          <ul className="hidden items-center gap-7 min-[1025px]:flex">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`nav-link ${active ? "active" : ""}`}
                    aria-current={active ? "page" : undefined}
                    onClick={(e) => handleNavClick(item.href, e)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <a
              href={registerHref}
              target={isExternalUrl(registerHref) ? "_blank" : undefined}
              rel={isExternalUrl(registerHref) ? "noopener" : undefined}
              className="btn btn-primary btn-sm"
            >
              <span className="sm:hidden">Register</span>
              <span className="hidden sm:inline">Register Now</span>
            </a>
            <button
              ref={menuBtnRef}
              id="menuBtn"
              type="button"
              className="icon-btn min-[1025px]:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobileMenu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <Icon name="x" /> : <Icon name="menu" />}
            </button>
          </div>
        </nav>
      </header>

      <div
        id="menuBackdrop"
        className={`menu-backdrop min-[1025px]:hidden ${menuOpen ? "open" : ""}`}
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
      />

      <aside
        id="mobileMenu"
        className={`offcanvas-drawer min-[1025px]:hidden ${menuOpen ? "open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="offcanvas-header">
          <Link
            href="/"
            className="shrink-0"
            aria-label="BETWIN home"
            onClick={(e) => {
              setMenuOpen(false);
              handleNavClick("/", e);
            }}
          >
            <Image
              src="/images/betwin-logo-400.webp"
              alt="BETWIN"
              width={140}
              height={36}
              className="nav-logo h-8 w-auto"
            />
          </Link>
          <button
            ref={closeBtnRef}
            id="menuCloseBtn"
            type="button"
            className="icon-btn"
            aria-label="Close menu"
            onClick={() => {
              setMenuOpen(false);
              menuBtnRef.current?.focus();
            }}
          >
            <Icon name="x" />
          </button>
        </div>

        <div className="offcanvas-body">
          <div className="offcanvas-nav-label">Navigation</div>
          <ul className="offcanvas-nav">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`mobile-link ${active ? "active" : ""}`}
                    aria-current={active ? "page" : undefined}
                    onClick={(e) => {
                      setMenuOpen(false);
                      handleNavClick(item.href, e);
                    }}
                  >
                    <span className="flex items-center gap-3">
                      <Icon name={item.icon} className="nav-ico" />
                      <span>{item.label}</span>
                    </span>
                    <Icon name="chevron-right" className="arrow-ico" />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="offcanvas-footer">
            <div className="flex flex-col gap-2.5">
              <a
                href={registerHref}
                target={isExternalUrl(registerHref) ? "_blank" : undefined}
                rel={isExternalUrl(registerHref) ? "noopener" : undefined}
                className="btn btn-primary w-full"
                onClick={() => setMenuOpen(false)}
              >
                Register Now <Icon name="arrow-right" />
              </a>
            </div>

            <div className="offcanvas-support">
              <div className="flex items-center justify-between text-xs text-muted">
                <span className="flex items-center gap-1.5">
                  <Icon name="headset" className="text-gold h-3.5 w-3.5" /> 24/7 Support
                </span>
                <span className="flex items-center gap-1.5 text-gold font-medium">
                  <Icon name="wallet" className="h-3.5 w-3.5" /> Fast Payments
                </span>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
