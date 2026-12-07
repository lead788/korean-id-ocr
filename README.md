# korean-id-ocr — 신분증 OCR (Korean ID card OCR)

[![npm](https://img.shields.io/npm/v/korean-id-ocr.svg)](https://www.npmjs.com/package/korean-id-ocr) [![license](https://img.shields.io/npm/l/korean-id-ocr.svg)](LICENSE)

**주민등록증·운전면허증 이미지에서 항목을 추출하는 OCR Node.js 라이브러리.** Extract fields from Korean resident ID card and driver license images.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

## 30초 시작

```bash
npm install korean-id-ocr
```

```js
const { readResidentCard } = require('korean-id-ocr');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await readResidentCard({ image: 'sample-image' });
console.log(result.data);
```

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-id-ocr)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await readResidentCard({ image: 'sample-image' }, { test: true });
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `readResidentCard()` | 주민등록증 항목 추출 | 12P |
| `readDriverLicense()` | 운전면허증 항목 추출 | 12P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `readResidentCard(input, options?)` — 주민등록증 항목 추출

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image` | file | 필수 | 주민등록증 앞면 이미지 파일입니다. JPG·PNG, 최대 50MB입니다. |

### `readDriverLicense(input, options?)` — 운전면허증 항목 추출

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image` | file | 필수 | 운전면허증 이미지 파일입니다. JPG·PNG, 최대 50MB입니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 자주 묻는 질문

**이미지는 어떻게 보내나요?**

image 에 Buffer 또는 { path: "파일경로" } 를 넘깁니다.

**추출한 값으로 진위확인도 할 수 있나요?**

추출한 값을 korean-id-verify 에 넘기면 진위를 확인합니다.

**조회가 실패하면 요금이 나가나요?**

오류 응답은 요금이 차감되지 않습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-id-verify | [npm](https://www.npmjs.com/package/korean-id-verify) | [GitHub](https://github.com/lead788/korean-id-verify) |
| korean-id-masking | [npm](https://www.npmjs.com/package/korean-id-masking) | [GitHub](https://github.com/lead788/korean-id-masking) |
| korean-ocr | [npm](https://www.npmjs.com/package/korean-ocr) | [GitHub](https://github.com/lead788/korean-ocr) |

## 링크

- [개발가이드](https://apick.app/dev_guide/ocr_identi1?utm_source=github&utm_medium=lib&utm_campaign=korean-id-ocr)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-id-ocr)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
