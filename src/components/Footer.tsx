import { ArrowUp } from "lucide-react";
import Brand from "./Brand";

export default function Footer() {
  return (
    <footer className="wrap footer">
      <Brand />
      <p>안채 — 한옥에서 가장 안쪽, 식구만 드나드는 곳. 회사 문서도 그 안에서만.</p>
      <small>© {new Date().getFullYear()} anchaeai</small>
      <a className="circle" aria-label="맨 위로" href="#home"><ArrowUp size={19} /></a>
    </footer>
  );
}
