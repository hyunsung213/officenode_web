# OfficeNode AI — 공식 소개 웹사이트

외부 클라우드 전송 0 Byte · 사내 유휴 PC 분산 색인 기반 폐쇄망 사내 문서 검색 AI **OfficeNode AI**의 공식 소개 랜딩 페이지(Next.js App Router + TypeScript + Tailwind CSS v4)입니다.

## 주요 구성
- **단일 플래그십 랜딩(`/`)**: Hero + 4대 실측 지표 → 현장의 2대 벽 & 3자 구조 비교 → **인터랙티브 사내 검색·원문 형광펜·RBAC 체험관** → 6대 핵심 엔진 Bento → **유휴 자원 유동 분산 & 0.25초 업무 양보 시뮬레이터** → 502GB·4,422만 벡터 실측 벤치마크 → 규모별 사양 가이드·1시간 오프라인 설치 흐름·직급별 실무 시나리오 → FAQ 및 무료 파일럿 문의(`hyunsung213312@gmail.com`)
- **가격표 비노출**: 도입 규모별 하드웨어 사양 가이드 및 무료 파일럿/시연 문의 중심으로 구성
- **서울 리전(`icn1`) Vercel 최적화**: `vercel.json`, 동적 OpenGraph 카드(`opengraph-image.tsx`), `sitemap.ts`, `robots.ts` 포함

## 로컬 실행
```bash
npm install
npm run dev
# http://localhost:3000
```

## 프로덕션 빌드 검증
```bash
npx tsc --noEmit
npm run lint
npm run build
```

## GitHub Push & Vercel 배포 가이드
1. GitHub에서 새 빈 저장소(예: `officenode-web`)를 생성합니다 (README/gitignore 체크 해제).
2. 아래 명령으로 원격 연결 후 Push합니다:
   ```bash
   git remote add origin https://github.com/hyunsung213/officenode-web.git
   git push -u origin main
   ```
3. [Vercel](https://vercel.com/new)에서 방금 올린 GitHub 저장소를 **Import** → **Deploy** 클릭하면 서울 리전(`icn1`)으로 자동 빌드·HTTPS 배포됩니다.
4. *(선택)* 배포 후 도메인이 확정되면 Vercel Environment Variables에 `NEXT_PUBLIC_SITE_URL`을 등록하고, 실시간 슬랙/웹훅 알림을 원하면 `CONTACT_WEBHOOK_URL`을 추가할 수 있습니다.
