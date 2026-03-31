"use client";

import { useState } from "react";

type FormState = {
  name: string;
  email: string;
  type: string;
  message: string;
};

const contactTypes = [
  "サービスに関するお問い合わせ",
  "スタジオの掲載希望",
  "メディアへの掲載・取材依頼",
  "採用に関するお問い合わせ",
  "その他",
];

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    type: contactTypes[0],
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", type: contactTypes[0], message: "" });
      } else {
        setStatus("error");
        setErrorMsg(data.error || "送信に失敗しました。もう一度お試しください。");
      }
    } catch {
      setStatus("error");
      setErrorMsg("ネットワークエラーが発生しました。もう一度お試しください。");
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px 16px",
    border: "1px solid var(--border)",
    borderRadius: 10,
    fontSize: 14,
    color: "var(--fg)",
    background: "var(--bg)",
    outline: "none",
    transition: "border-color .2s",
    fontFamily: "var(--font-noto)",
    lineHeight: 1.6,
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: 13,
    fontWeight: 600,
    marginBottom: 8,
    color: "var(--fg)",
  };

  return (
    <section
      id="contact"
      className="section-pad"
      style={{ background: "var(--bg)", padding: "120px 40px" }}
    >
      <div
        style={{
          maxWidth: 800,
          margin: "0 auto 56px",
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
          Contact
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
          お問い合わせ
        </h2>
        <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 2 }}>
          サービスに関するご質問、スタジオの掲載希望、
          <br />
          メディアへの掲載・取材依頼など、お気軽にご連絡ください。
        </p>
      </div>

      <div
        className="contact-box"
        style={{
          maxWidth: 700,
          margin: "0 auto",
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: 24,
          padding: "56px 48px",
        }}
      >
        {status === "success" ? (
          <div
            style={{
              textAlign: "center",
              padding: "40px 0",
            }}
          >
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: "50%",
                background: "rgba(233,30,120,.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px",
                fontSize: 24,
              }}
            >
              ✓
            </div>
            <h3
              style={{
                fontSize: 20,
                fontWeight: 700,
                marginBottom: 12,
                color: "var(--fg)",
              }}
            >
              送信完了しました
            </h3>
            <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 2 }}>
              お問い合わせありがとうございます。
              <br />
              内容を確認の上、担当者よりご連絡いたします。
            </p>
            <button
              onClick={() => setStatus("idle")}
              style={{
                marginTop: 24,
                padding: "10px 24px",
                background: "transparent",
                border: "1px solid var(--border)",
                borderRadius: 100,
                fontSize: 13,
                cursor: "pointer",
                color: "var(--muted)",
                fontFamily: "var(--font-noto)",
              }}
            >
              別のお問い合わせをする
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
                marginBottom: 24,
              }}
              className="form-row"
            >
              <div>
                <label htmlFor="name" style={labelStyle}>
                  お名前 <span style={{ color: "var(--accent)" }}>*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="山田 太郎"
                  value={form.name}
                  onChange={handleChange}
                  style={inputStyle}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "var(--accent)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "var(--border)")
                  }
                />
              </div>
              <div>
                <label htmlFor="email" style={labelStyle}>
                  メールアドレス <span style={{ color: "var(--accent)" }}>*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="example@email.com"
                  value={form.email}
                  onChange={handleChange}
                  style={inputStyle}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "var(--accent)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "var(--border)")
                  }
                />
              </div>
            </div>

            <div style={{ marginBottom: 24 }}>
              <label htmlFor="type" style={labelStyle}>
                お問い合わせ種別
              </label>
              <select
                id="type"
                name="type"
                value={form.type}
                onChange={handleChange}
                style={{
                  ...inputStyle,
                  cursor: "pointer",
                  appearance: "none",
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%236b6b65' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 16px center",
                  paddingRight: 40,
                }}
                onFocus={(e) =>
                  (e.target.style.borderColor = "var(--accent)")
                }
                onBlur={(e) =>
                  (e.target.style.borderColor = "var(--border)")
                }
              >
                {contactTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: 32 }}>
              <label htmlFor="message" style={labelStyle}>
                お問い合わせ内容 <span style={{ color: "var(--accent)" }}>*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                placeholder="お問い合わせ内容をご記入ください"
                value={form.message}
                onChange={handleChange}
                style={{
                  ...inputStyle,
                  resize: "vertical",
                  minHeight: 140,
                }}
                onFocus={(e) =>
                  (e.target.style.borderColor = "var(--accent)")
                }
                onBlur={(e) =>
                  (e.target.style.borderColor = "var(--border)")
                }
              />
            </div>

            {status === "error" && (
              <div
                style={{
                  marginBottom: 20,
                  padding: "12px 16px",
                  background: "rgba(233,30,120,.06)",
                  border: "1px solid rgba(233,30,120,.2)",
                  borderRadius: 10,
                  fontSize: 13,
                  color: "var(--accent)",
                }}
              >
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="contact-btn"
              style={{ width: "100%", cursor: status === "sending" ? "not-allowed" : "pointer", opacity: status === "sending" ? 0.7 : 1 }}
            >
              {status === "sending" ? "送信中..." : "送信する"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
