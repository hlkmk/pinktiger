# pinktiger

직접 만든 앱 링크 모음 페이지 → https://pinktiger.web.app

- 페이지: `public/index.html` (새 앱이 생기면 카드 하나 추가)
- main에 합치면 GitHub Actions가 Firebase Hosting(pinktiger 프로젝트, 열쇠 JSON의 project_id를 자동으로 사용)에 자동 배포해요.
- 필요한 비밀값: `FIREBASE_SERVICE_ACCOUNT` (서비스 계정 JSON)
