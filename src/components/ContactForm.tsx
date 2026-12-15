"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Copy } from "lucide-react";
import { CONTACT_EMAIL } from "@/data/siteData";
import styles from "./Contact.module.css";

type Inquiry = {
  subject: string;
  summaryText: string;
  delivered: boolean;
};

export default function ContactForm({ hasWebhook }: { hasWebhook: boolean }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Inquiry | null>(null);
  const [copied, setCopied] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const nameInput = useRef<HTMLInputElement>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    setError("");
    setBusy(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(form), formats: form.getAll("formats") }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.error || "입력하신 내용을 다시 확인해 주세요.");
        return;
      }
      if (data.delivered) nameInput.current?.form?.reset();
      setResult(data);
      requestAnimationFrame(() => {
        panel.current?.focus({ preventScroll: true });
        panel.current?.scrollIntoView({ block: "center" });
      });
    } catch {
      setError("연결이 원활하지 않습니다. 잠시 후 다시 시도하거나 이메일로 문의해 주세요.");
    } finally {
      setBusy(false);
    }
  }

  async function copyInquiry(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setError("아래 내용을 직접 선택해 복사해 주세요.");
    }
  }

  return (
    <div className={styles.formWrap}>
      <form hidden={!!result} method="post" action="/api/contact" onSubmit={submit}>
        <fieldset className={styles.fields} disabled={busy}>
          <div className={styles.pair}>
            <label>성함<input ref={nameInput} name="name" autoComplete="name" required maxLength={60} placeholder="홍길동" /></label>
            <label>회사명 <span>(선택)</span><input name="company" autoComplete="organization" maxLength={100} placeholder="회사 또는 소속" /></label>
          </div>
          <label>회신 이메일<input name="email" type="email" inputMode="email" autoComplete="email" required maxLength={254} placeholder="name@company.com" /></label>
          <label>문의 내용 <span>(선택)</span>
            <textarea name="message" rows={3} maxLength={1200} placeholder="예를 들어, PC 5대로 사내 문서를 검색하고 싶어요." />
          </label>
          <details className={styles.optional}>
            <summary>인원과 문서 정보 추가 (선택)<ChevronDown size={18} /></summary>
            <div className={styles.pair}>
              <label>사용 인원
                <select name="teamSize">
                  <option value="">미정</option>
                  {["1~10인", "11~30인", "31~100인", "101인 이상"].map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label>문서 용량
                <select name="docVolume">
                  <option value="">미정</option>
                  {["10GB 미만", "10~100GB", "100~500GB", "500GB 이상"].map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
            </div>
            <div className={styles.checks}>
              {["한글", "PDF", "엑셀", "구형 오피스", "DRM"].map((item) => (
                <label key={item}><input name="formats" type="checkbox" value={item} /> {item}</label>
              ))}
            </div>
          </details>
          <button className="btn btn-primary" type="submit">
            {busy ? "처리 중…" : hasWebhook ? "문의 보내기" : "이메일 문의서 만들기"} <ArrowRight size={19} />
          </button>
        </fieldset>
        {!hasWebhook && <p className={styles.hint}>다음 화면에서 메일 앱을 열어 직접 전송해 주세요.</p>}
      </form>

      {result && (
        <div className={styles.result} ref={panel} tabIndex={-1}>
          {result.delivered ? (
            <>
              <h3>도입 문의가 접수됐습니다.</h3>
              <p>입력하신 이메일로 회신드리겠습니다.</p>
            </>
          ) : (
            <>
              <h3>메일 앱에서 전송해 주세요.</h3>
              <p>아직 문의가 전송되지 않았습니다. 메일 앱이 열리지 않으면 내용을 복사해 {CONTACT_EMAIL}으로 보내 주세요.</p>
              <a className="btn btn-primary" href={"mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(result.subject) + "&body=" + encodeURIComponent(result.summaryText)}>
                메일 앱 열기 <ArrowUpRight size={19} />
              </a>
              <button className={styles.copy} onClick={() => copyInquiry(result.subject + "\n\n" + result.summaryText)}>
                <Copy size={16} />{copied ? "복사 완료" : "내용 복사"}
              </button>
              <pre>{result.summaryText}</pre>
            </>
          )}
          <button className={styles.edit} onClick={() => {
            setResult(null);
            setCopied(false);
            setError("");
            requestAnimationFrame(() => nameInput.current?.focus());
          }}>{result.delivered ? "새 문의 작성" : "내용 수정"}</button>
        </div>
      )}
      {error && <p className={styles.error} role="alert">{error}</p>}
    </div>
  );
}
