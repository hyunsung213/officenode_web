import { NextResponse } from "next/server";

export interface ContactPayload {
  name: string;
  company: string;
  email: string;
  teamSize: string;
  docVolume: string;
  formats: string[];
  message: string;
}

const CONTACT_RECIPIENT = "hyunsung213312@gmail.com";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ContactPayload>;

    const name = (body.name ?? "").trim();
    const company = (body.company ?? "").trim();
    const email = (body.email ?? "").trim();
    const teamSize = (body.teamSize ?? "10~30인").trim();
    const docVolume = (body.docVolume ?? "50GB 이하").trim();
    const formats = Array.isArray(body.formats)
      ? body.formats.filter((item): item is string => typeof item === "string").slice(0, 8)
      : [];
    const message = (body.message ?? "").trim();

    if (!name || !email) {
      return NextResponse.json(
        { ok: false, error: "성함과 회신 이메일을 입력해 주세요." },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return NextResponse.json(
        { ok: false, error: "올바른 이메일 형식을 입력해 주세요." },
        { status: 400 }
      );
    }

    const subject = `[OfficeNode AI 파일럿·시연 문의] ${company || name} (${teamSize})`;
    const summaryText = [
      `담당자: ${name}`,
      `회사/소속: ${company || "(미입력)"}`,
      `회신 이메일: ${email}`,
      `예상 사용 인원: ${teamSize}`,
      `보유 문서 규모: ${docVolume}`,
      `주요 문서 포맷: ${formats.length > 0 ? formats.join(", ") : "일반 오피스 문서"}`,
      "",
      "[문의 내용]",
      message || "(별도 내용 없음 — 무료 파일럿/시연 상담 희망)",
    ].join("\n");

    // Optional webhook forward (e.g. Slack/Discord/Resend) when configured in Vercel Env
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: `${subject}\n\n${summaryText}`,
        }),
      }).catch(() => {
        // Non-blocking fallback so user still receives ready-to-send summary
      });
    }

    return NextResponse.json({
      ok: true,
      recipient: CONTACT_RECIPIENT,
      subject,
      summaryText,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "요청을 처리하지 못했습니다. 입력 값을 확인해 주세요." },
      { status: 400 }
    );
  }
}
