import FadeIn from "./FadeIn";

const services = [
  {
    badge: "SERVICE 01",
    title: "Dance Studio Lab",
    sub: "ダンススタジオ横断検索サービス",
    desc: "日時・広さ・設備など、ダンサーが本当に必要とする条件でスタジオを横断検索できるサービスです。バミリ数、鏡面数、床質、撮影設備など、ダンスに特化した検索条件を業界で唯一提供しています。",
    features: [
      "日時・広さ・バミリなど詳細条件で検索",
      "撮影用設備・機材レンタル情報も網羅",
      "鏡面数・床質・壁色など練習環境を比較可能",
      "スタジオ掲載は随時受付中",
    ],
    url: "https://dance-studio-lab.com/",
    urlLabel: "dance-studio-lab.com",
    bgStyle: { background: "linear-gradient(135deg,#fef0f5,#fff5f8)" },
    mockType: "studio",
  },
  {
    badge: "SERVICE 02",
    title: "Dance Cover Lab（だんらぼ）",
    sub: "カバーダンス専門メディア",
    desc: "K-POP・ボカロ・アイドルなど、カバーダンスに特化した専門メディアです。踊ってみた動画のまとめや、大学ダンスサークルの紹介など、カバーダンスシーンの情報を幅広く発信しています。",
    features: [
      "K-POP、ボカロ、アイドル等ジャンル別に検索",
      "大学ダンスサークル情報も充実",
      "カバーダンスシーンのトレンドを網羅",
      "アーティスト・楽曲別にコンテンツを整理",
    ],
    url: "https://dancecoverlab.com/",
    urlLabel: "dancecoverlab.com",
    bgStyle: { background: "linear-gradient(135deg,#f1f1f1,#fafafa)" },
    mockType: "media",
  },
] as const;

export default function Services() {
  return (
    <section
      id="services"
      className="section-pad"
      style={{ background: "var(--bg)", padding: "120px 40px" }}
    >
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
            Services
          </div>
          <h2
            style={{
              fontSize: "clamp(28px,4vw,42px)",
              fontWeight: 700,
              lineHeight: 1.4,
              marginBottom: 20,
              letterSpacing: "-0.02em",
            }}
          >
            事業内容
          </h2>
          <p style={{ fontSize: 16, color: "var(--muted)", lineHeight: 2 }}>
            ダンサーの「踊る空間」と「発信する機会」を支える
            <br />
            2つのプロダクトを運営しています。
          </p>
        </div>
      </FadeIn>

      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: 40,
        }}
      >
        {services.map((service) => (
          <FadeIn key={service.badge}>
            <div
              className="service-item service-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
              }}
            >
              {/* Service image (replaces mock screenshot) */}
              <div
                style={{
                  padding: 48,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  ...service.bgStyle,
                }}
              >
                <div
                  style={{
                    width: "100%",
                    maxWidth: 420,
                    borderRadius: 12,
                    overflow: "hidden",
                    boxShadow: "0 8px 32px rgba(0,0,0,.08)",
                    border: "1px solid rgba(0,0,0,.06)",
                  }}
                >
                  <img
                    src={`/api/service-image?type=${
                      service.mockType === "studio" ? "studio" : "cover"
                    }`}
                    alt={service.title}
                    loading="lazy"
                    decoding="async"
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                </div>
              </div>

              {/* Info */}
              <div
                style={{
                  padding: 48,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    display: "inline-block",
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    color: "var(--accent)",
                    background: "rgba(233,30,120,.06)",
                    padding: "6px 14px",
                    borderRadius: 100,
                    marginBottom: 20,
                    width: "fit-content",
                  }}
                >
                  {service.badge}
                </div>
                <h3
                  style={{
                    fontSize: 26,
                    fontWeight: 700,
                    marginBottom: 8,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {service.title}
                </h3>
                <div
                  style={{
                    fontFamily: "var(--font-outfit)",
                    fontSize: 14,
                    color: "var(--muted)",
                    marginBottom: 20,
                    fontWeight: 500,
                  }}
                >
                  {service.sub}
                </div>
                <p
                  style={{
                    fontSize: 14,
                    color: "var(--muted)",
                    lineHeight: 2.2,
                    marginBottom: 28,
                  }}
                >
                  {service.desc}
                </p>
                <ul
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    marginBottom: 32,
                    padding: 0,
                    listStyle: "none",
                  }}
                >
                  {service.features.map((f) => (
                    <li
                      key={f}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 10,
                        fontSize: 13,
                        color: "var(--fg)",
                      }}
                    >
                      <span
                        style={{
                          color: "var(--accent)",
                          fontWeight: 700,
                          fontSize: 16,
                          lineHeight: 1.5,
                          flexShrink: 0,
                        }}
                      >
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={service.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="service-link"
                >
                  サイトを見る{" "}
                  <span style={{ fontFamily: "var(--font-outfit)", fontSize: 18 }}>
                    →
                  </span>
                </a>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
