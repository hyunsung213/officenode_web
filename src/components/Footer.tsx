import { ArrowUp } from "lucide-react";
import Brand from "./Brand";

export default function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap footer">
        <Brand />
        <p><b>안채</b> — 한옥에서 가장 안쪽, 식구만 드나드는 곳. 회사 문서도 그 안에서만 다룹니다.</p>
        <div className="footer-side">
          <small>© {new Date().getFullYear()} anchaeai</small>
          <a className="icon-btn" aria-label="맨 위로" href="#home"><ArrowUp size={19} /></a>
        </div>
      </div>
    </footer>
  );
}
