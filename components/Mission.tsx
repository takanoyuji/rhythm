import FadeIn from "./FadeIn";

const cards = [
  {
    num: "01",
    title: "Mission",
    text: "テクノロジーの力で、ダンス文化の発展に貢献する。情報の非対称性をなくし、すべてのダンサーが最適な環境で活動できる社会を目指します。",
  },
  {
    num: "02",
    title: "Vision",
    text: "ダンスに関わるすべての人にとっての「最初に開くサイト」になる。スタジオ探しから情報収集まで、ダンス活動の起点となるプラットフォームを構築します。",
  },
  {
    num: "03",
    title: "Value",
    text: "ユーザー起点で考え、ダンサー自身が本当に求めている価値を提供し続ける。現場の声に耳を傾け、プロダクトを磨き続けます。",
  },
];

export default function Mission() {
  return (
    <section
      id="mission"
      className="section-pad"
      style={{
        background: "var(--fg)",
        color: "#fff",
        padding: "120px 40px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative glow */}
      <div
        style={{
          position: "absolute",
          top: -200,
          right: -200,
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle,rgba(233,30,120,.1) 0%,transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <FadeIn>
        <div style={{ maxWidth: 800, margin: "0 auto 72px", textAlign: "center" }}>
          <div
            style={{
              fontFamily: "var(--font-outfit)",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.2em",
              color: "var(--accent)",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Mission / Vision / Value
          </div>
          <h2
            style={{
              fontSize: "clamp(28px,4vw,42px)",
              fontWeight: 700,
              lineHeight: 1.4,
              marginBottom: 20,
              letterSpacing: "-0.02em",
              color: "#fff",
            }}
          >
            すべてのダンサーに、
            <br />
            最高の環境を届ける
          </h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,.5)", lineHeight: 2 }}>
            私たちの行動指針をご紹介します。
          </p>
        </div>
      </FadeIn>

      <FadeIn>
        <div
          className="mission-grid"
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: 32,
          }}
        >
          {cards.map((card) => (
            <div key={card.num} className="mission-card">
              <div
                style={{
                  fontFamily: "var(--font-outfit)",
                  fontSize: 48,
                  fontWeight: 800,
                  color: "var(--accent)",
                  lineHeight: 1,
                  marginBottom: 20,
                  opacity: 0.7,
                }}
              >
                {card.num}
              </div>
              <h3
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  marginBottom: 14,
                  color: "#fff",
                }}
              >
                {card.title}
              </h3>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,.5)", lineHeight: 2 }}>
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
