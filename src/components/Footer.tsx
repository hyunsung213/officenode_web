import { ArrowUp } from "lucide-react";
import Brand from "./Brand";

export default function Footer() {
  return (
    <footer className="wrap footer">
      <Brand />
      <small>© {new Date().getFullYear()} OfficeNode AI</small>
      <a className="circle" aria-label="맨 위로" href="#home"><ArrowUp size={19} /></a>
    </footer>
  );
}
