import FadeIn from "./FadeIn";

export default function About() {
  return (
    <section
      id="about"
      className="section-pad"
      style={{ background: "var(--bg)", padding: "120px 40px" }}
    >
      <FadeIn>
        <div
          className="about-grid"
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "center",
          }}
        >
          {/* Visual */}
          <div
            style={{
              position: "relative",
              aspectRatio: "4/3",
              background: "var(--section-bg)",
              borderRadius: 24,
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src="/images/image_studiomedia.png"
              alt="Studio × Media"
              loading="lazy"
              decoding="async"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                display: "block",
              }}
            />
          </div>

          {/* Text */}
          <div>
            <h3
              style={{
                fontSize: 28,
                fontWeight: 700,
                lineHeight: 1.5,
                marginBottom: 24,
                letterSpacing: "-0.01em",
              }}
            >
              ダンサーに必要な
              <br />
              情報インフラをつくる
            </h3>
            <p
              style={{ color: "var(--muted)", fontSize: 15, lineHeight: 2.2, marginBottom: 20 }}
            >
              私たちは、ダンスカルチャーに特化したITサービスを企画・開発・運営している会社です。
            </p>
            <p
              style={{ color: "var(--muted)", fontSize: 15, lineHeight: 2.2, marginBottom: 20 }}
            >
              「練習場所が見つからない」「もっと多くの人にダンスの魅力を届けたい」——ダンサーが日常的に感じる課題を、
              <span style={{ color: "var(--fg)", fontWeight: 500 }}>
                テクノロジーの力で解決
              </span>
              することをミッションに掲げています。
            </p>
            <p style={{ color: "var(--muted)", fontSize: 15, lineHeight: 2.2 }}>
              ダンススタジオの横断検索サービスと、カバーダンス専門メディアの2つのプロダクトを中心に、ダンサーの活動をあらゆる面からサポートします。
            </p>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
