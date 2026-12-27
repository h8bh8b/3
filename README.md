# 3

## Anduril 심층 분석 시각화 리포트

Claude 아티팩트로 만든 대시보드를 옮긴 정적 웹페이지. 2026년 12월 25일 기준 조사이며 Anduril의 공식 자료가 아님.

### 보는 방법

저장소를 내려받아 `index.html`을 브라우저로 열면 됨. 서버나 설치, 인터넷 연결이 필요 없음.

### 파일

| 파일 | 내용 |
| --- | --- |
| `index.html` | 본문. 원본을 일반 HTML 문서로 감싼 것 |
| `charts.js`, `style.css` | 차트 코드와 스타일. 원본 그대로 |
| `data/*.json` | 데이터셋 31개. 원본 그대로이며 대부분 행마다 출처가 있음 |
| `datasets.json` | 데이터셋별 제목과 설명 |
| `data.js` | `data/*.json`을 묶은 생성 파일 |
| `runtime.js`, `theme.css` | Claude 대시보드 환경을 대신하는 코드와 색상. 이 저장소에서 새로 작성 |
| `vendor/` | d3 7.9.0 (ISC 라이선스) |

데이터를 고친 뒤에는 아래 명령으로 `data.js`를 다시 만들어야 함.

```bash
node scripts/build-data.mjs
```
