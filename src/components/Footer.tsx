import { Mail, Lock } from "lucide-react";
import { OfficeNodeLogo } from "@/components/Navbar";
import { CONTACT_EMAIL } from "@/data/siteData";

export default function Footer() {
  return (
    <footer className="border-t border-[#283037] bg-[#0E1113] text-[#98A2AD]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-md">
            <OfficeNodeLogo dark />
            <p className="mt-3 text-[13.5px] leading-[1.7] text-[#8E99A4]">
              외부 클라우드 전송 0 Byte, 추가 GPU 서버 없이 기존 사내 PC 유휴 자원으로 구축하는
              폐쇄망 사내 문서 검색·질의응답 AI.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#283037] bg-[#161B1E] px-3 py-1.5 font-mono text-[11.5px] text-[#34B8A6]">
              <Lock className="h-3.5 w-3.5" />
              100% On-Premise · Zero External Cloud Egress
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:items-end">
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] font-medium text-[#CBD5E1]">
              <a href="#problem" className="hover:text-white">
                현장 문제
              </a>
              <a href="#simulator" className="hover:text-white">
                라이브 체험
              </a>
              <a href="#capabilities" className="hover:text-white">
                핵심 기능
              </a>
              <a href="#fluid-compute" className="hover:text-white">
                유휴 분산
              </a>
              <a href="#benchmarks" className="hover:text-white">
                실측 성능
              </a>
              <a href="#deployment" className="hover:text-white">
                도입 가이드
              </a>
            </div>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-2 inline-flex items-center gap-2 font-mono text-[13px] font-semibold text-[#F5C451] hover:underline"
            >
              <Mail className="h-4 w-4" />
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-[#22292F] pt-6 text-[12px] text-[#6E7883] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} OfficeNode AI. All rights reserved.</p>
          <p className="font-mono">
            Verified on 502.91 GB · 557,690 Docs · 44.22M Vectors · ACL Leak 0
          </p>
        </div>
      </div>
    </footer>
  );
}
