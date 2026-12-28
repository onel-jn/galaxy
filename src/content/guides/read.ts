import type { Guide } from '../types'
import {
  icon,
  longPress,
  menu,
  openSettings,
  openDisplay,
  openNavigationBar,
  turnOn,
  AI_MAY_DIFFER,
  NEED_LOGIN,
  button,
} from '../steps'

export const read: Guide[] = [
  {
    id: 'circle',
    title: '동그라미 그려서 검색하기',
    summary: '꽃 이름, 물건 이름 찾기',
    icon: 'circle',
    source: 1847951,
    keywords: '서클 투 서치 서클로 검색 인터넷 꽃 이름',
    why: '화면에 보이는 것에 동그라미만 그리면 무엇인지 찾아줘요. 글자를 칠 필요가 없어요.',
    need: '인터넷(와이파이)에 연결되어 있어야 해요.',
    parts: [
      {
        title: '이렇게 하세요',
        steps: [
          icon('궁금한 사진이나 화면을 여세요', '갤러리', 'photo'),
          longPress('아래 가운데 홈 버튼을 길게 누르세요'),
          icon('궁금한 것에 손가락으로 동그라미를 그리세요', '동그라미 그리기', 'circle'),
          menu('아래에 나온 검색 결과를 보세요', '검색 결과'),
        ],
      },
      {
        title: '안 되면 설정을 확인하세요',
        steps: [
          openSettings,
          openDisplay,
          openNavigationBar,
          turnOn('‘서클 투 서치’를 켜세요', '서클 투 서치'),
        ],
      },
    ],
    tips: [
      '사진뿐 아니라 인터넷이나 다른 앱 화면에서도 쓸 수 있어요.',
      '첫 화면의 연습용 휴대폰에서 먼저 연습해 보세요.',
      AI_MAY_DIFFER,
    ],
  },

  {
    id: 'web',
    title: '긴 인터넷 글 짧게 줄여 읽기',
    summary: '뉴스를 핵심만 요약',
    icon: 'web',
    source: 1847913,
    keywords: '뉴스 기사 삼성 인터넷 요약 번역 브라우징 어시스트',
    why: '긴 뉴스나 글을 휴대폰이 핵심만 간추려 줘요.',
    need: `${NEED_LOGIN} ‘삼성 인터넷’ 앱에서만 돼요.`,
    parts: [
      {
        title: '처음 한 번만 설정하세요',
        steps: [
          icon('‘삼성 인터넷’ 앱을 여세요', '인터넷', 'web'),
          icon('오른쪽 아래 ‘도구’를 누르세요', '도구', 'menu'),
          menu('‘설정’을 누르세요', '설정'),
          turnOn('‘브라우징 어시스트’를 켜세요', '브라우징 어시스트'),
          turnOn('그 안에서 ‘요약’과 ‘번역’도 켜세요', '요약'),
        ],
      },
      {
        title: '글을 읽을 때 이렇게 하세요',
        steps: [
          icon('화면 아래 ‘브라우징 어시스트’ 아이콘을 누르세요', '브라우징 어시스트', 'star'),
          button('‘요약’을 누르세요', '요약'),
        ],
      },
    ],
    tips: ['외국어 글은 ‘요약’ 대신 ‘번역’을 누르세요.', AI_MAY_DIFFER],
  },

  {
    id: 'voice',
    title: '녹음한 말을 글자로 바꾸기',
    summary: '모임이나 상담 내용 정리',
    icon: 'mic',
    source: 1847983,
    keywords: '음성 녹음 텍스트 변환 회의 요약',
    why: '녹음한 내용을 글자로 적어주고, 짧게 요약도 해줘요.',
    need: NEED_LOGIN,
    parts: [
      {
        title: '글자로 바꾸기',
        steps: [
          icon('‘음성 녹음’ 앱을 여세요', '음성 녹음', 'mic'),
          menu('바꾸고 싶은 녹음을 누르세요', '음성 001'),
          icon('‘텍스트 변환 어시스트’를 누르세요', '텍스트 변환 어시스트', 'star'),
          menu('‘텍스트 변환’을 누르세요', '텍스트 변환'),
          button('언어를 고르고 ‘텍스트 변환’을 누르세요', '텍스트 변환'),
        ],
      },
      { title: '짧게 요약하기', steps: [button('글자로 바꾼 녹음에서 ‘요약’을 누르세요', '요약')] },
    ],
    tips: ['녹음이 너무 짧으면 요약이 되지 않아요.', AI_MAY_DIFFER],
  },

  {
    id: 'note',
    title: '메모를 보기 좋게 정리하기',
    summary: '긴 메모를 짧게 요약',
    icon: 'note',
    source: 1856524,
    keywords: '삼성 노트 어시스트 메모 요약',
    why: '삼성 노트에 적어둔 메모를 요약하거나 맞춤법을 고쳐줘요.',
    parts: [
      {
        title: '이렇게 하세요',
        steps: [
          icon('‘삼성 노트’ 앱을 여세요', '삼성 노트', 'note'),
          menu('정리할 노트를 누르세요', '내 노트'),
          icon('‘노트 어시스트’ 아이콘을 누르세요', '노트 어시스트', 'star'),
          menu('‘요약’이나 ‘철자 및 문법’을 누르세요', '요약'),
        ],
      },
    ],
    tips: [
      '요약과 자동 서식은 200자가 넘는 메모에서만 돼요.',
      'S펜으로 쓸 때는 글씨를 또박또박 써야 잘 알아봐요.',
    ],
  },
]
