import Image from "next/image";

export default function Hero() {
  return (
    <section
      className="hero-section"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "120px 40px 80px",
      }}
    >
      {/* Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(135deg,#1a1a18 0%,#2a2420 40%,#1a1a18 100%)",
          zIndex: 0,
        }}
      />

      {/* Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px)",
          backgroundSize: "80px 80px",
          zIndex: 1,
        }}
      />

      {/* Glow */}
      <div
        className="hero-glow"
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle,rgba(233,30,120,.15) 0%,transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          zIndex: 1,
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          maxWidth: 900,
          width: "100%",
        }}
      >
        <div style={{ marginBottom: 48 }}>
          <Image
            src="/images/logo_white.png"
            alt="RHYTHM"
            width={180}
            height={44}
            style={{ height: 44, width: "auto", display: "inline-block" }}
            priority
          />
        </div>

        <div
          style={{
            display: "inline-block",
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: "0.15em",
            color: "var(--accent2)",
            textTransform: "uppercase",
            marginBottom: 32,
            padding: "8px 20px",
            border: "1px solid rgba(233,30,120,.3)",
            borderRadius: 100,
            fontFamily: "var(--font-outfit)",
          }}
        >
          Dance × Technology
        </div>

        <h1
          style={{
            fontFamily: "var(--font-outfit)",
            fontSize: "clamp(48px,8vw,96px)",
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.04em",
            color: "#fff",
            marginBottom: 28,
          }}
        >
          Find Your
          <br />
          <span style={{ color: "var(--accent2)" }}>Rhythm</span>
        </h1>

        <div
          style={{
            display: "inline-flex",
            gap: 16,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <a href="#services" className="cta-primary">
            事業内容を見る
          </a>
          <a href="#contact" className="cta-secondary">
            お問い合わせ
          </a>
        </div>

        {/* Stats */}
        <div
          className="hero-stats"
          style={{
            display: "flex",
            gap: 60,
            justifyContent: "center",
            marginTop: 72,
            paddingTop: 48,
            borderTop: "1px solid rgba(255,255,255,.08)",
            flexWrap: "wrap",
          }}
        >
          {[
            { num: "2", suffix: "", label: "運営サービス" },
            { num: "1.6", suffix: "万", label: "掲載スタジオ" },
            { num: "200", suffix: "+", label: "制作ダンス動画" },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: "var(--font-outfit)",
                  fontSize: 42,
                  fontWeight: 700,
                  color: "#fff",
                  lineHeight: 1.1,
                }}
              >
                {stat.num}
                <span style={{ fontSize: 20, fontWeight: 400, opacity: 0.6 }}>
                  {stat.suffix}
                </span>
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: "rgba(255,255,255,.4)",
                  marginTop: 6,
                  letterSpacing: "0.05em",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
