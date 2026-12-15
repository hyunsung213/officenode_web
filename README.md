# anchaeai 소개 사이트

Next.js App Router와 TypeScript로 만든 한글 제품 소개·문의 페이지입니다. 기존 사무실 PC를 활용하는 온프레미스 문서 AI를 소개합니다.

## 로컬 실행

```bash
npm ci
npm run dev
```

기본 접속 주소는 [localhost:3000](http://localhost:3000)입니다. 글꼴과 이미지 모두 사이트에서 제공합니다.

## 페이지 구성

- 첫 화면(`#home`)은 스크롤로 진행하는 이야기입니다. 한옥 정면에서 지붕이 두 쪽으로 열리고, 지면선을 축으로 정면이 접히며 ㅁ자 평면도가 펼쳐집니다. 평면도 안에서 직원들이 자리·문서고·회의실 사이를 오가고, 스크롤에 따라 네 단계(문제 → 안채 한 칸 → 권한대로 → 담장 안)가 차례로 강조됩니다.
  - 단계 문구는 `src/data/siteData.ts`의 `STORY_INTRO`, `STORY_STEPS`에서 고칩니다.
  - 그림(`HanokScene.tsx`)과 사람 동선(`officeWalkers.ts`)은 같은 평면도 좌표(가로 1000 × 세로 900)를 씁니다. 스크롤 엔진은 `HanokStory.tsx`입니다.
  - 동작 줄이기를 켜면 확대·이동·걷기 없이 평면도를 고정해 두고 단계 강조만 바뀝니다.
- 섹션 단위로 휠을 가로채거나 스냅하지 않습니다. 휠·트랙패드·키보드·터치 모두 일반 스크롤로 움직입니다.
- `#fluid-compute`는 업무 중, 점심시간, 퇴근 후의 분산 처리와 업무 재개에 따른 작업 이관을 보여줍니다.
- `#simulator`는 사내 문서 검색 예시입니다. 질문을 고른 뒤 출처를 눌러 원문을 읽거나, 열람 권한을 바꿔 연봉표에 대한 답변을 비교할 수 있습니다.
- `#faq`에는 사양, 폐쇄망, 지원 문서, 권한과 시험 환경을 정리했습니다.
- `#contact`에서 이메일로 바로 문의하거나 회사 정보를 담은 문의서를 작성할 수 있습니다.

검색 결과와 작업 이관은 브라우저에서 실행하는 예시입니다. 실제 고객 문서나 anchaeai 서버에 연결하지 않습니다. 예시 문구, FAQ, 수신 이메일은 `src/data/siteData.ts`에서 관리합니다.

## 문의 처리

`POST /api/contact`는 성함과 이메일을 확인하고 메일 제목과 본문을 만듭니다. 선택 정보는 회사명, 사용 인원, 문서 규모, 파일 형식, 문의 내용입니다.

- `CONTACT_WEBHOOK_URL`을 설정하면 서버가 해당 주소에 `{"text":"…"}` 형태로 문의 내용을 전달합니다. HTTP 2xx 응답을 받으면 접수 화면을 표시합니다.
- 웹훅이 없거나 전송에 실패한 경우에는 메일 앱 링크와 복사 가능한 초안을 제공합니다. 이 경우 방문자가 메일 앱에서 전송을 완료해야 합니다.
- `NEXT_PUBLIC_SITE_URL`은 공유 주소, 사이트맵과 robots 설정에 사용합니다. 기본 주소는 [officenode-web.vercel.app](https://officenode-web.vercel.app)입니다.

## 검증

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Vercel 리전 설정은 `vercel.json`에 있습니다. 카카오톡 등에서 보이는 공유 이미지는 `src/app/opengraph-image.png`입니다.
