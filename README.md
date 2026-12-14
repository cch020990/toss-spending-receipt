# 🧾 내 소비 성향 영수증 (앱인토스 비게임 미니앱)

8문항 문답으로 나의 소비 스타일을 영수증 형태로 진단하는 토스 전용 비게임 미니앱입니다.
React + Vite + TypeScript로 작성되었고, GitHub Actions에서 테스트 → 웹 번들 → `.ait` 아티팩트까지 자동으로 빌드됩니다.

- 앱인토스 `appName`: `my-spend-receipt` (콘솔 등록값)
- 표시 이름(콘솔 등록값): `내 소비 성향 영수증`
- 카테고리: 비게임
- 기본 색상: `#3182F6` (토스 블루)

---

## 📁 구조

```
.
├─ index.html                  # Vite 진입점 (/src/main.tsx 로드)
├─ apps-in-toss.config.ts      # 앱인토스 SDK 3.x 설정 (구 granite.config.ts)
├─ vite.config.ts
├─ tsconfig.json
├─ package.json
├─ src/
│  ├─ main.tsx
│  ├─ App.tsx                  # 문답 8단계 + 결과 영수증 화면
│  ├─ scoring.ts               # 점수 계산·동점 처리 규칙
│  ├─ scoring.test.ts          # 3^8 = 6,561 조합 전수 테스트 (Vitest)
│  ├─ styles.css
│  └─ data/questions.json      # 문항·유형·영수증 데이터
├─ test_combinations.py        # 같은 규칙의 Python 교차 검증 스크립트
└─ .github/workflows/build-ait.yml
```

## 🛠 로컬 빌드

Node 20 이상에서 실행합니다.

```bash
npm install
npm test          # 6,561 조합 전수 테스트
npm run build     # tsc + vite build → dist/
npx ait build     # dist/ 를 묶어 my-spend-receipt.ait 생성
```

`ait build`는 프로젝트 루트의 `apps-in-toss.config.ts`를 읽고, `webBundleDir`(기본 `dist`)의 산출물을 묶어
`appName` 이름의 `.ait` 파일(`my-spend-receipt.ait`)을 만듭니다. 콘솔 업로드는 토스 비즈니스 콘솔 > 개발자 센터에서 진행합니다.

> ⚠️ `.github/workflows/build-ait.yml`에는 아직 이전 파일명(`spending-receipt.ait`)이 하드코딩되어 있습니다.
> CI가 그대로 실패하므로, 워크플로의 `ls -la` / `upload-artifact.path` 항목을 `my-spend-receipt.ait`(또는 `*.ait`)로 바꿔 주세요.

## 🤖 GitHub Actions

`.github/workflows/build-ait.yml`이 `main` 브랜치 푸시(또는 수동 실행)마다 다음을 수행합니다.

1. Node 20 설치
2. `npm install`
3. `npm test` (6,561 조합 전수)
4. `npm run build` (tsc + vite build)
5. `npx ait build`
6. 심사 규칙 자동 검사 — 외부 링크 0건, 하단 60px 광고 세이프존
7. `actions/upload-artifact@v4`로 `.ait` 아티팩트(`spending-receipt-ait`)와 `dist` 번들 업로드

빌드된 `.ait`는 실행 화면의 Artifacts에서 내려받습니다.

## 📋 검수 8선 자가 진단 결과

1. **외부 아웃링크 0건**: 코드·텍스트 내 `http/https` 주소 및 스토어·SNS 주소 0건.
2. **하단 60px 광고 세이프존**: `<div className="ad-slot">` 60px 확보.
3. **10초 컷 / 첫 화면 즉시 진입**: 온보딩·회원가입 없이 1번 문항부터 시작, 8문항 탭 후 즉시 결과.
4. **자체 헤더·뒤로가기 없음**: 상단 자체 바·로고 없이 "← 이전" 텍스트만 지원.
5. **CDN 의존 0건**: 외부 폰트·스크립트·이미지 없이 기기 기본 시스템 폰트 사용.
6. **가짜 동작 없음**: 결과 복사는 클립보드 실제 텍스트 복사만 구현.
7. **카테고리 = 비게임**: 순수 성향 체크 유틸리티 (추첨·사행성 요소 없음).
8. **문구 규정 준수**: '당첨/보장/수익확정/투자권유' 표현 0건, "이 결과는 재미로 보는 참고용입니다" 표시.

## 🧪 전수 검증 결과

- 총 조합 수: 3^8 = **6,561개** 전수 검증
- 가성비 수호자(saver) 2,226건 (33.9%) · 미래투자 빌더(builder) 1,687건 (25.7%)
- 소확행 힐러(healer) 1,445건 (22.0%) · 얼리어답터(early) 1,203건 (18.3%)
- 결과: 오류 0건, 모든 조합이 4개 유형 중 하나로 정상 도출

## ⚙️ SDK 3.x 설정 메모

- 설정 파일 이름이 `granite.config.ts` → `apps-in-toss.config.ts`로 바뀌었습니다. 3.x CLI(`ait build`)는 후자만 읽습니다.
- `brand.displayName`, `brand.icon`, `web`, `webViewProps` 설정은 3.0에서 제거되었고, 앱 이름·아이콘·카테고리는 콘솔에서 관리합니다.
- `brand.primaryColor`는 deprecated이지만 토스 블루 유지용으로 남겨 두었습니다.
- `webViewProps` → `webView`, `outdir` → `webBundleDir`로 이름이 바뀌었습니다.

## 📝 콘솔 심사 신청서 문구

**앱 소개 (2줄)**
```
8가지 가벼운 질문으로 나의 평소 소비 패턴을 분석해 재미있는 영수증 형태로 보여주는 소비 성향 체크 미니앱입니다. 회원가입이나 로그인 없이 10초 만에 결과를 확인할 수 있습니다.
```

**주요 기능 (3줄)**
```
- 8문항의 직관적인 소비 상황 질문에 답하면 4가지 맞춤형 소비 영수증 결과가 즉시 도출됩니다.
- 내 성향과 잘 맞는 소비 꿀팁 3가지와 무의식적으로 새는 돈을 막아주는 조심할 점 2가지를 함께 제공합니다.
- 복잡한 가입 없이 기기 내에서만 안전하게 계산되며, 클립보드 복사 버튼으로 결과를 메신저나 SNS에 쉽게 공유할 수 있습니다.
```

**개인정보·외부 연결 (1줄)**
```
외부 서버를 두지 않고 사용자 기기 안에서만 계산하며, 수집하는 개인정보가 없고 외부 링크도 일절 포함하지 않았습니다.
```
