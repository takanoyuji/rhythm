import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, type, message } = body;

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "名前・メールアドレス・お問い合わせ内容は必須です。" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "有効なメールアドレスを入力してください。" },
        { status: 400 }
      );
    }

    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not set");
      return NextResponse.json(
        { error: "メール送信の設定が未完了です。" },
        { status: 500 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const { error } = await resend.emails.send({
      from: "rhythm.inc Contact Form <noreply@rhythm-inc.co.jp>",
      to: ["info@rhythm-inc.co.jp"],
      reply_to: email,
      subject: `【お問い合わせ】${type || "お問い合わせ"} - ${name}様`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #1a1a18;">
          <div style="background: #1a1a18; padding: 24px 32px; border-radius: 8px 8px 0 0;">
            <h2 style="color: #fff; margin: 0; font-size: 18px;">お問い合わせが届きました</h2>
          </div>
          <div style="background: #fff; border: 1px solid #e8e6e0; border-top: none; padding: 32px; border-radius: 0 0 8px 8px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #e8e6e0; font-weight: 600; font-size: 13px; width: 160px; color: #6b6b65;">お名前</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #e8e6e0; font-size: 14px;">${escapeHtml(name)}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #e8e6e0; font-weight: 600; font-size: 13px; color: #6b6b65;">メールアドレス</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #e8e6e0; font-size: 14px;">${escapeHtml(email)}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #e8e6e0; font-weight: 600; font-size: 13px; color: #6b6b65;">種別</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #e8e6e0; font-size: 14px;">${escapeHtml(type || "未選択")}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; font-weight: 600; font-size: 13px; color: #6b6b65; vertical-align: top;">内容</td>
                <td style="padding: 12px 0; font-size: 14px; line-height: 1.8; white-space: pre-wrap;">${escapeHtml(message)}</td>
              </tr>
            </table>
          </div>
          <p style="font-size: 11px; color: #6b6b65; text-align: center; margin-top: 16px;">
            このメールは rhythm.inc コーポレートサイトのお問い合わせフォームから送信されました。
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "メールの送信に失敗しました。しばらく後でお試しください。" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "予期しないエラーが発生しました。" },
      { status: 500 }
    );
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
