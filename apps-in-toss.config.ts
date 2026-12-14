import { defineConfig } from '@apps-in-toss/web-framework/config';

/**
 * 앱인토스(SDK 3.x) 설정
 *
 * - 설정 파일 이름: SDK 3.0.0부터 `granite.config.ts` → `apps-in-toss.config.ts`
 *   (`granite.config.ts`는 3.x CLI가 읽지 않아 `ait build`가 "Config 파일을 찾을 수 없습니다"로 실패합니다.)
 * - 앱 이름(displayName)과 아이콘, 카테고리(비게임)는 SDK 3.x에서 설정 항목이 사라지고
 *   앱인토스 콘솔의 앱 정보에서 등록·관리합니다.
 * - `brand`는 deprecated이며, 토스 블루(#3182F6)를 유지하기 위해 primaryColor만 남겨 둡니다.
 */
export default defineConfig({
  appName: 'my-spend-receipt',
  brand: {
    primaryColor: '#3182F6',
  },
  permissions: [],
  webView: {},
  webBundleDir: 'dist',
});
