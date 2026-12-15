import { FileSearch, Server, ShieldCheck, WifiOff } from "lucide-react";
import { SPECS, SPECS_NOTE, VALUES } from "@/data/siteData";
import styles from "./ProductSections.module.css";

const ICONS = { server: Server, shield: ShieldCheck, quote: FileSearch, offline: WifiOff };

/** 핵심 가치: 사실만 담은 네 장의 카드 */
export function ValueGrid() {
  return (
    <section className="section" aria-labelledby="values-title">
      <div className="wrap">
        <header className="section-head">
          <p className="eyebrow">핵심 가치</p>
          <h2 id="values-title">회사 안에서 끝나는 AI</h2>
        </header>
        <ul className={styles.values}>
          {VALUES.map(({ icon, title, body }) => {
            const Icon = ICONS[icon];
            return (
              <li key={title} className={"card " + styles.value}>
                <span className={styles.icon}><Icon size={19} strokeWidth={1.9} /></span>
                <h3 className="h3">{title}</h3>
                <p>{body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** 도입 사양: FAQ의 권장 사양과 같은 수치 */
export function SpecsSection() {
  return (
    <section id="specs" className="section section-alt" aria-labelledby="specs-title">
      <div className="wrap">
        <header className="section-head">
          <p className="eyebrow">도입 사양</p>
          <h2 id="specs-title">지금 있는 PC로 시작하세요.</h2>
          <p className="lead">사용 인원에 따른 권장 사양입니다. 문서 규모와 동시 사용자 수에 따라 달라질 수 있어요.</p>
        </header>
        <div className={styles.specs}>
          {SPECS.map(({ team, note, rows }) => (
            <div key={team} className={"card " + styles.spec}>
              <p className={styles.team}>{team}</p>
              <p className={styles.specNote}>{note}</p>
              <dl>
                {rows.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd className="num">{v}</dd></div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <p className={"caption " + styles.footnote}>{SPECS_NOTE}</p>
      </div>
    </section>
  );
}
