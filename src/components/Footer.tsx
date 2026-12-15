import { ArrowUp } from "lucide-react";
import Brand from "./Brand";

export default function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap footer">
        <Brand />
        <p>AnchaeAI의 이름은 한옥의 가장 안쪽 공간, 안채에서 왔습니다. 회사 문서도 회사 안에서만 다룹니다.</p>
        <div className="footer-side">
          <small>© {new Date().getFullYear()} AnchaeAI</small>
          <a className="icon-btn" aria-label="맨 위로" href="#home"><ArrowUp size={18} /></a>
        </div>
      </div>
    </footer>
  );
}
