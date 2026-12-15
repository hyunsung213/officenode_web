"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Check, ChevronDown, Copy, FileText, LockKeyhole, X } from "lucide-react";
import { SIM_SCENARIOS, type SimSourceCard } from "@/data/siteData";
import { LogoMark } from "./Brand";
import styles from "./Simulator.module.css";

export default function LiveProductSimulator() {
  const [index, setIndex] = useState(0);
  const [role, setRole] = useState("staff");
  const [source, setSource] = useState<SimSourceCard | null>(null);
  const [copy, setCopy] = useState<"idle" | "success" | "error">("idle");
  const dialog = useRef<HTMLDialogElement>(null);
  const example = SIM_SCENARIOS[index];
  const restricted = example.restrictedForStaff && role === "staff";

  function openSource(item: SimSourceCard) {
    setSource(item);
    setCopy("idle");
    dialog.current?.showModal();
  }

  async function copyPath(path: string) {
    try {
      await navigator.clipboard.writeText(path);
      setCopy("success");
    } catch {
      setCopy("error");
    }
  }

  return (
    <section id="simulator" className={"section " + styles.demo}>
      <div className="content">
        <div className="section-heading">
          <p className="eyebrow">AI 체험</p>
          <h2>이 답은 <em>어디서</em> 찾았을까요?</h2>
          <p className="description">예시 질문을 고른 뒤 답변 아래의 원문 파일을 열어 보세요. 열람 권한을 바꾸면 답도 달라집니다.</p>
        </div>
        <div className={styles.window + " frame brackets"}>
          <div className={styles.bar}>
            <span className={styles.title}><LogoMark size={24} />안채 <small>사내 문서 검색</small></span>
            <label>
              <span>열람 권한</span>
              <select name="role" aria-label="열람 권한" value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="staff">품질팀 사원</option>
                <option value="exec">대표이사</option>
              </select>
              <ChevronDown size={16} />
            </label>
          </div>
          <div className={styles.body}>
            <div className={styles.examples} role="group" aria-label="예시 질문">
              {SIM_SCENARIOS.map((item, i) => (
                <button key={item.id} aria-pressed={index === i} onClick={() => setIndex(i)}>
                  {item.chipLabel}
                </button>
              ))}
            </div>
            <div className={styles.chat} aria-live="polite">
              <p className={styles.question}>{example.question}</p>
              <div className={styles.reply} key={example.id + role}>
                {restricted ? (
                  <>
                    <b><LockKeyhole size={19} />열람 권한이 필요합니다.</b>
                    <p>품질팀 사원은 임원실 문서를 볼 수 없어요. 위에서 열람 권한을 ‘대표이사’로 바꿔 보세요.</p>
                  </>
                ) : (
                  <>
                    <p>{example.answer}</p>
                    {example.sources.map((file) => (
                      <button className={styles.file} key={file.id} onClick={() => openSource(file)} aria-haspopup="dialog">
                        <FileText size={18} />{file.title}<ArrowUpRight size={17} />
                      </button>
                    ))}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
        <p className={styles.note}>가상의 사내 문서와 미리 작성된 답변으로 구성한 체험 화면입니다.</p>
      </div>

      <dialog ref={dialog} className={styles.source} aria-labelledby="source-title">
        <div className={styles.dialogBar}>
          <h3 id="source-title">원문 미리보기</h3>
          <button className="icon-btn" onClick={() => dialog.current?.close()} aria-label="원문 닫기"><X size={20} /></button>
        </div>
        {source && (
          <>
            <h4>{source.title}</h4>
            <span>{source.location} · {source.modifiedAt}</span>
            <article>
              <p>{source.contextBefore}</p>
              <p><mark>{source.highlightedText}</mark></p>
              <p>{source.contextAfter}</p>
            </article>
            <p className={styles.path}>{source.path}</p>
            <button className={styles.file} onClick={() => copyPath(source.path)}>
              {copy === "success" ? <><Check size={16} />복사 완료</> : <><Copy size={16} />예시 경로 복사</>}
            </button>
            {copy === "error" && <p role="alert">경로를 직접 선택해 복사해 주세요.</p>}
          </>
        )}
      </dialog>
    </section>
  );
}
