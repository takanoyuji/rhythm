import Image from "next/image";

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--fg)",
        color: "rgba(255,255,255,.4)",
        padding: "60px 40px 40px",
      }}
    >
      <div
        className="footer-inner"
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 40,
          flexWrap: "wrap",
        }}
      >
        {/* Brand */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Image
            src="/images/logo_white.png"
            alt="RHYTHM"
            width={100}
            height={24}
            style={{ height: 24, width: "auto" }}
          />
          <p style={{ fontSize: 12, lineHeight: 2 }}>
            テクノロジーの力で、
            <br />
            ダンス文化を前進させる。
          </p>
        </div>

        {/* Links */}
        <div style={{ display: "flex", gap: 48 }}>
          <div>
            <h4
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: "rgba(255,255,255,.6)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 16,
                fontFamily: "var(--font-outfit)",
              }}
            >
              Services
            </h4>
            {[
              { label: "Dance Studio Lab", url: "https://dance-studio-lab.com/" },
              { label: "Dance Cover Lab", url: "https://dancecoverlab.com/" },
            ].map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
                style={{
                  display: "block",
                  fontSize: 13,
                  textDecoration: "none",
                  marginBottom: 10,
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div>
            <h4
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: "rgba(255,255,255,.6)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 16,
                fontFamily: "var(--font-outfit)",
              }}
            >
              Company
            </h4>
            {[
              { label: "会社について", href: "#about" },
              { label: "会社概要", href: "#company" },
              { label: "お問い合わせ", href: "#contact" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="footer-link"
                style={{
                  display: "block",
                  fontSize: 13,
                  textDecoration: "none",
                  marginBottom: 10,
                }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div
        style={{
          maxWidth: 1100,
          margin: "40px auto 0",
          paddingTop: 24,
          borderTop: "1px solid rgba(255,255,255,.06)",
          textAlign: "center",
          fontSize: 11,
          fontFamily: "var(--font-outfit)",
          color: "rgba(255,255,255,.3)",
        }}
      >
        &copy; 2024 rhythm.inc All rights reserved.
      </div>
    </footer>
  );
}
