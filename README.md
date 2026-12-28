# 갤럭시 S24 쉬운 사용법

아버지를 위한 갤럭시 S24 안내 사이트. React + TypeScript + SCSS (Vite).

## 실행

| 하고 싶은 일 | 명령 |
| --- | --- |
| 고치면서 바로 보기 | `npm run dev` |
| 완성본 만들기 | `npm run build` → `dist/index.html` 한 파일로 나오며 더블클릭으로 열려요 |
| 코드 모양 정리 | `npm run format` |

바깥 폴더의 `index.html`은 개발용이라 더블클릭하면 빈 화면이 나와요. 완성본은 `dist/index.html`이에요.

## 사용법 추가하기

`src/content/guides/`에서 분류에 맞는 파일을 열고, 목록에 하나를 더 적으면 끝이에요. 목록, 검색, 상세 화면에 자동으로 나와요.

```ts
{
  id: 'alarm',                    // 영문, 다른 글과 겹치지 않게
  title: '알람 맞추기',
  summary: '아침에 깨워줘요',
  icon: 'bell',                   // src/components/icons.ts 에 있는 이름
  source: 12345,                  // 삼성전자서비스 글 번호
  keywords: '알람 시계 기상',       // 검색에만 쓰여요
  why: '정한 시간에 소리로 알려줘요.',
  parts: [
    {
      title: '이렇게 하세요',
      steps: [
        icon('‘시계’ 앱을 여세요', '시계', 'bell'),
        menu('‘알람’을 누르세요', '알람'),
        turnOn('스위치를 켜세요', '오전 7:00'),
        button('‘저장’을 누르세요', '저장'),
      ],
    },
  ],
  tips: ['소리 크기도 함께 확인하세요.'],
},
```

단계 그림은 `src/content/steps.ts`에 있는 함수로 만들어요: `menu` `turnOn` `turnOff` `icon` `button` `swipeDown` `swipeUp` `swipeIn` `slideRight` `longPress` `text`(그림 없음).

## 어디를 고치나요

| 바꾸고 싶은 것 | 파일 |
| --- | --- |
| 사용법 글 | `src/content/guides/*.ts` |
| 분류 이름·순서 | `src/content/index.ts` |
| 여러 글에 나오는 같은 단계 (예: ‘설정’ 앱 열기) | `src/content/steps.ts` |
| 색, 글자 크기 3단계, 어두운 화면 | `src/styles/_tokens.scss` |
| 아이콘 | `src/components/icons.ts` |

## 배포

`main`에 푸시하면 GitHub Actions가 사이트를 만들어 <https://onel-jn.github.io/galaxy/> 에 올려요. 처음 한 번은 저장소의 Settings → Pages → Source를 **GitHub Actions**로 바꿔야 해요.
