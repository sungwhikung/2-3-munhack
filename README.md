# 2-3-munhack

## 사용법

- GitHub Pages 주소로 한 번 접속하면 이후에는 **인터넷 없이도** 열립니다. (휴대폰에서는 "홈 화면에 추가"하면 앱처럼 쓸 수 있어요.)
- 필기·암기 기록은 브라우저에 저장됩니다. 기기를 바꿀 때는 상단 **백업** 버튼을 쓰세요.

## 수정할 때

- 작품 필기는 `index.html`의 `INITIAL_WORKS`를 고치면 됩니다.
- 화면 스타일(클래스)을 바꿨다면 CSS를 다시 만들어 주세요:
  ```bash
  cd tools && npm install && npm run build
  ```
- 파일을 고친 뒤에는 `sw.js`의 `CACHE` 버전(`munhack-v1` → `munhack-v2`)을 올려야 오프라인 캐시가 갱신됩니다.
