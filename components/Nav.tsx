"use client";

import Image from "next/image";
import { useState } from "react";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        background: "rgba(250,250,248,.88)",
        borderBottom: "1px solid var(--border)",
        transition: "all .3s",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 72,
        }}
        className="px-6 md:px-10"
      >
        <a href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center" }}>
          <Image
            src="/images/logo_clear.png"
            alt="RHYTHM"
            width={120}
            height={28}
            style={{ height: 28, width: "auto" }}
          />
        </a>

        {/* Desktop nav */}
        <ul
          className="hidden md:flex"
          style={{ gap: 32, listStyle: "none", margin: 0, padding: 0 }}
        >
          {[
            { href: "#about", label: "会社について" },
            { href: "#mission", label: "ミッション" },
            { href: "#services", label: "事業内容" },
            { href: "#company", label: "会社概要" },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                style={{
                  textDecoration: "none",
                  color: "var(--muted)",
                  fontSize: 13,
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                  transition: "color .25s",
                  fontFamily: "var(--font-noto)",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLAnchorElement).style.color = "var(--fg)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLAnchorElement).style.color = "var(--muted)")
                }
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <a
            href="#contact"
            className="hidden md:inline-block"
            style={{
              background: "var(--fg)",
              color: "#fff",
              padding: "10px 24px",
              borderRadius: 100,
              fontSize: 13,
              fontWeight: 500,
              textDecoration: "none",
              transition: "all .25s",
              letterSpacing: "0.02em",
            }}
            onMouseEnter={(e) => {
              const el = e.target as HTMLAnchorElement;
              el.style.background = "var(--accent)";
              el.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              const el = e.target as HTMLAnchorElement;
              el.style.background = "var(--fg)";
              el.style.transform = "translateY(0)";
            }}
          >
            お問い合わせ
          </a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 8,
              display: "flex",
              flexDirection: "column",
              gap: 5,
            }}
            aria-label="メニューを開く"
          >
            <span
              style={{
                display: "block",
                width: 22,
                height: 2,
                background: "var(--fg)",
                transition: "all .3s",
                transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none",
              }}
            />
            <span
              style={{
                display: "block",
                width: 22,
                height: 2,
                background: "var(--fg)",
                transition: "all .3s",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                display: "block",
                width: 22,
                height: 2,
                background: "var(--fg)",
                transition: "all .3s",
                transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none",
              }}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            background: "rgba(250,250,248,.97)",
            borderTop: "1px solid var(--border)",
            padding: "16px 24px 24px",
          }}
          className="md:hidden"
        >
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 4 }}>
            {[
              { href: "#about", label: "会社について" },
              { href: "#mission", label: "ミッション" },
              { href: "#services", label: "事業内容" },
              { href: "#company", label: "会社概要" },
              { href: "#contact", label: "お問い合わせ" },
            ].map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: "block",
                    textDecoration: "none",
                    color: "var(--fg)",
                    fontSize: 15,
                    fontWeight: 500,
                    padding: "12px 0",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
