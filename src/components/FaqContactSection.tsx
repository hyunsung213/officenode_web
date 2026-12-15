import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { CONTACT_EMAIL, FAQ_ITEMS } from "@/data/siteData";
import ContactForm from "./ContactForm";
import styles from "./Contact.module.css";

export default function FaqContactSection() {
  return (
    <>
      <section id="faq" className="section">
        <div className={"wrap " + styles.faq}>
          <header className={"section-head " + styles.faqHead}>
            <p className="eyebrow">자주 묻는 질문</p>
            <h2>도입 전에<br />궁금하신 것들</h2>
            <p className="lead">사양, 폐쇄망, 지원 문서, 권한과 시험 환경을 정리했습니다.</p>
            <a className={"text-link " + styles.more} href="#contact">더 궁금한 점은 도입 문의 <ArrowRight size={16} /></a>
          </header>
          <div className={styles.questions}>
            {FAQ_ITEMS.map(({ id, q, a, details }) => (
              <details key={id} id={id}>
                <summary>{q}<ChevronDown size={20} /></summary>
                <p>{a}</p>
                {details && <ul>{details.map((item) => <li key={item}>{item}</li>)}</ul>}
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className={"section " + styles.contact} id="contact">
        <div className={"wrap " + styles.layout}>
          <header className={"section-head " + styles.contactHead}>
            <p className="eyebrow">도입 문의</p>
            <h2>우리 사무실 PC로도<br />가능할까요?</h2>
            <p className="lead">
              지금 쓰는 PC와 문서에 맞는 구성을 함께 찾아드려요. 무료 시연이나 소규모 파일럿도 문의하실 수 있습니다.
            </p>
            <a className={styles.email} href={"mailto:" + CONTACT_EMAIL}>
              {CONTACT_EMAIL}<ArrowUpRight size={18} />
            </a>
          </header>
          <div className={styles.formFrame}>
            <ContactForm hasWebhook={Boolean(process.env.CONTACT_WEBHOOK_URL)} />
          </div>
        </div>
      </section>
    </>
  );
}
