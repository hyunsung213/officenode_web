import { ArrowUpRight, ChevronDown } from "lucide-react";
import { CONTACT_EMAIL, FAQ_ITEMS } from "@/data/siteData";
import ContactForm from "./ContactForm";
import styles from "./Contact.module.css";

export default function FaqContactSection() {
  return (
    <>
      <section id="faq" className={"section content " + styles.faq}>
        <div className="section-copy">
          <p className="eyebrow">FAQ</p>
          <h2>자주 묻는 질문</h2>
        </div>
        <div className={styles.questions}>
          {FAQ_ITEMS.map(({ id, q, a, details }) => (
            <details key={id} id={id}>
              <summary>{q}<ChevronDown size={22} /></summary>
              <p>{a}</p>
              {details && <ul>{details.map((item) => <li key={item}>{item}</li>)}</ul>}
            </details>
          ))}
        </div>
      </section>
      <section className={"section " + styles.contact} id="contact">
        <div className={"content " + styles.layout}>
          <div className="section-copy">
            <p className="eyebrow">도입 문의</p>
            <h2>우리 사무실에도<br />가능할까요?</h2>
            <p className="description">
              지금 쓰는 PC와 문서에 맞는 구성을 함께 찾아드려요. 무료 시연이나 파일럿도 문의하실 수 있습니다.
            </p>
            <a className={styles.email} href={"mailto:" + CONTACT_EMAIL}>
              {CONTACT_EMAIL}<ArrowUpRight size={20} />
            </a>
          </div>
          <ContactForm hasWebhook={Boolean(process.env.CONTACT_WEBHOOK_URL)} />
        </div>
      </section>
    </>
  );
}
