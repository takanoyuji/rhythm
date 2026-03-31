import FadeIn from "./FadeIn";

const rows = [
  { label: "会社名", value: "株式会社リズム（rhythm.inc）" },
  { label: "法人番号", value: "0111-01-106042" },
  { label: "設立", value: "2024年1月30日（令和6年）" },
  {
    label: "所在地",
    value: "〒160-0023\n東京都新宿区西新宿7-5-9",
    multiline: true,
  },
  {
    label: "事業内容",
    value:
      "ダンススタジオ横断検索サービスの企画・運営\nカバーダンス専門メディアの企画・運営\nその他ダンス関連Webサービスの開発",
    multiline: true,
  },
  {
    label: "主要サービス",
    links: [
      { label: "Dance Studio Lab", url: "https://dance-studio-lab.com/" },
      { label: "Dance Cover Lab（だんらぼ）", url: "https://dancecoverlab.com/" },
    ],
  },
];

export default function Company() {
  return (
    <section
      id="company"
      style={{
        background: "var(--section-bg)",
        padding: "120px 40px",
      }}
      className="section-pad"
    >
      <FadeIn>
        <div
          style={{
            maxWidth: 800,
            margin: "0 auto 72px",
            textAlign: "center",
          }}
        >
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
            Company
          </div>
          <h2
            style={{
              fontSize: "clamp(28px,4vw,42px)",
              fontWeight: 700,
              lineHeight: 1.4,
              letterSpacing: "-0.02em",
            }}
          >
            会社概要
          </h2>
        </div>
      </FadeIn>

      <FadeIn>
        <dl
          style={{
            maxWidth: 800,
            margin: "0 auto",
            background: "var(--card)",
            borderRadius: 20,
            overflow: "hidden",
            border: "1px solid var(--border)",
          }}
        >
          {rows.map((row, i) => (
            <div
              key={row.label}
              style={{
                display: "grid",
                gridTemplateColumns: "200px 1fr",
                borderBottom: i < rows.length - 1 ? "1px solid var(--border)" : "none",
              }}
            >
              <dt
                style={{
                  padding: "20px 32px",
                  fontSize: 13,
                  fontWeight: 600,
                  background: "var(--section-bg)",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {row.label}
              </dt>
              <dd
                style={{
                  padding: "20px 32px",
                  fontSize: 14,
                  color: "var(--muted)",
                  lineHeight: 1.9,
                  margin: 0,
                }}
              >
                {row.links ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    {row.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "var(--accent)", textDecoration: "none" }}
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                ) : row.multiline ? (
                  <span style={{ whiteSpace: "pre-line" }}>{row.value}</span>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </FadeIn>
    </section>
  );
}
