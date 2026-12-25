"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import "./Navbar.css";

export default function Navbar() {
  const pathname = usePathname();
  
  return (
    <nav
      className="site-nav container-fluid"
    >
      <header className="site-nav__inner row align-items-center">
        <div className="col-3">
          <Link href="/" className="site-nav__logo">
            Rishi
          </Link>
        </div>
        <div className="col-9 d-flex justify-content-between align-items-center">
          <div className="site-nav__list">
            <Link href="/work" className={`site-nav__link ${pathname === "/work" ? "active" : ""}`}>Work</Link>
            <Link href="/about" className={`site-nav__link ${pathname === "/about" ? "active" : ""}`}>About</Link>
          </div>
          
          <Link href="/contact" className={`site-nav__link ${pathname === "/contact" ? "active" : ""}`}>Contact</Link>
        </div>
      </header>
    </nav>
  );
}