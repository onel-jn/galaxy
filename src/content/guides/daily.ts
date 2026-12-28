import type { Guide } from '../types'
import {
  openSettings,
  menu,
  turnOn,
  button,
  longPress,
  pullDown,
  icon,
  text,
  openDisplay,
  openNavigationBar,
  swipeUp,
  swipeIn,
  openUsefulFeatures,
} from '../steps'

export const daily: Guide[] = [
  {
    id: 'wifi',
    title: '와이파이 연결하기',
    summary: '데이터 요금 걱정 없이',
    icon: 'wifi',
    source: 39173,
    keywords: '와이파이 wifi 인터넷 연결 비밀번호 공유기 데이터',
    why: '집이나 가게의 무선 인터넷에 연결해요.',
    need: '와이파이 이름과 비밀번호를 준비하세요. 집에서는 공유기에 붙은 스티커를 살펴보세요.',
    parts: [
      {
        title: '이렇게 하세요',
        steps: [
          openSettings,
          menu('‘연결’을 누르세요', '연결'),
          menu('‘Wi-Fi’를 누르세요', 'Wi-Fi'),
          turnOn('꺼져 있으면 켜세요', '사용 중'),
          menu('연결할 와이파이 이름을 누르세요', '와이파이 이름'),
          button('비밀번호를 쓰고 ‘연결’을 누르세요', '연결'),
        ],
      },
      {
        title: '비밀번호가 맞는데 안 될 때',
        steps: [
          longPress('와이파이 이름을 길게 누르세요'),
          button('‘네트워크 삭제’를 누르세요', '네트워크 삭제'),
          button('그 이름을 다시 누르고 비밀번호를 새로 쓰세요', '연결'),
        ],
      },
    ],
    tips: [
      '비밀번호는 영어 대문자와 소문자를 구분해요.',
      '비밀번호가 없는 낯선 와이파이에서는 은행 앱을 쓰지 않는 편이 안전해요.',
    ],
  },

  {
    id: 'flash',
    title: '손전등 켜기',
    summary: '어두운 곳에서 바로',
    icon: 'torch',
    source: 40068,
    keywords: '손전등 플래시 후레쉬 불빛 어두운',
    why: '휴대폰 뒤쪽 불빛을 손전등으로 써요.',
    parts: [
      {
        title: '켜고 끄기',
        steps: [pullDown, icon('‘손전등’을 누르세요. 끌 때도 한 번 더 누르면 돼요', '손전등', 'torch')],
      },
      {
        title: '밝기 바꾸기',
        steps: [
          longPress('‘손전등’을 길게 누르세요'),
          turnOn('‘사용’으로 바꾸세요', '사용'),
          button('1단계부터 5단계 중에서 밝기를 고르고 ‘완료’를 누르세요', '완료'),
        ],
      },
    ],
    tips: [
      '손전등이 안 보이면 한 번 더 쓸어내리거나 옆으로 넘겨보세요.',
      '그래도 없으면 점 세 개(더보기) → ‘버튼 편집’에서 손전등을 끌어다 놓으세요.',
    ],
  },

  {
    id: 'qr',
    title: 'QR 코드 찍기',
    summary: '네모난 점무늬를 읽어요',
    icon: 'qr',
    source: 26044,
    keywords: 'qr 큐알 코드 스캔 카메라 메뉴판',
    why: '식당 메뉴판이나 안내문의 네모난 무늬를 비추면 해당 화면으로 연결돼요.',
    parts: [
      {
        title: '이렇게 하세요',
        steps: [
          icon('‘카메라’ 앱을 여세요', '카메라', 'camera'),
          icon('네모난 무늬가 화면에 다 들어오게 비추세요. 사진은 안 찍어도 돼요', 'QR 코드', 'qr'),
          button('화면에 뜬 주소를 확인하고 누르세요', '사이트로 이동'),
        ],
      },
      {
        title: '안 읽히면 설정을 확인하세요',
        steps: [
          icon('‘카메라’ 앱에서 메뉴를 누르세요', '메뉴', 'menu'),
          menu('‘설정’을 누르세요', '설정'),
          turnOn('‘QR 코드 스캔’을 켜세요', 'QR 코드 스캔'),
        ],
      },
    ],
    tips: [
      '모르는 문자나 길거리 전단의 QR 코드는 조심하세요. 비밀번호나 카드 번호를 쓰라고 하면 바로 닫으세요.',
    ],
  },

  {
    id: 'shot',
    title: '보고 있는 화면 저장하기',
    summary: '화면을 사진처럼 찍어요',
    icon: 'shot',
    source: 165627,
    keywords: '캡처 캡쳐 스크린샷 화면 저장 녹화',
    why: '길 안내나 예약 내용을 사진으로 남겨두면 나중에 다시 볼 수 있어요.',
    parts: [
      {
        title: '이렇게 하세요',
        steps: [
          text('저장하고 싶은 화면을 여세요'),
          icon('옆 버튼과 음량 내리기 버튼을 동시에 짧게 눌렀다 떼세요', '동시에 짧게', 'shot'),
          icon('‘갤러리’ 앱에서 찍힌 화면을 확인하세요', '갤러리', 'photo'),
        ],
      },
    ],
    tips: [
      '버튼을 오래 누르면 다른 메뉴가 나올 수 있어요. 짧게 누르세요.',
      '은행 앱처럼 화면 저장을 막아둔 앱도 있어요.',
      '움직이는 화면은 위에서 쓸어내린 메뉴의 ‘화면 녹화’로 남길 수 있어요.',
    ],
  },

  {
    id: 'nav',
    title: '화면 아래 버튼 바꾸기',
    summary: '버튼이 사라졌을 때도 보세요',
    icon: 'hand',
    source: 1847851,
    keywords: '내비게이션 바 홈 버튼 뒤로 제스처 스와이프',
    why: '화면 아래의 홈·뒤로 버튼이 안 보이거나 바꾸고 싶을 때 보세요. 버튼이 보이는 방식이 처음 설정이에요.',
    parts: [
      {
        title: '버튼 보이게 하기',
        steps: [openSettings, openDisplay, openNavigationBar, menu('‘버튼’을 고르세요', '버튼')],
      },
      {
        title: '버튼 없이 손으로 쓸어 움직이기',
        steps: [
          swipeUp('처음 화면으로: 맨 아래를 위로 쓸어올리세요'),
          swipeUp('최근에 쓴 앱: 아래를 위로 쓸어올리다가 잠깐 멈추세요'),
          swipeIn('뒤로 가기: 화면 옆 끝을 안쪽으로 미세요'),
        ],
      },
    ],
    tips: [
      '손으로 쓸어서 쓰려면 같은 메뉴에서 ‘스와이프 제스처’를 고르세요.',
      '버튼 모양이나 순서는 ‘옵션 더보기’에서 바꿀 수 있어요.',
    ],
  },

  {
    id: 'weather',
    title: '잠금화면에 날씨 보여주기',
    summary: '비 오면 사진에도 비가 와요',
    icon: 'sun',
    source: 1847901,
    keywords: '배경화면 날씨 효과 눈 비',
    why: '밖에 눈이 오면 잠금화면 사진에도 눈이 내려요. 가족 사진으로 해보세요.',
    need: '‘설정 → 위치’가 켜져 있어야 해요.',
    parts: [
      {
        title: '먼저 기능을 켜세요',
        steps: [
          openSettings,
          openUsefulFeatures,
          menu('‘실험실’을 누르세요', '실험실'),
          turnOn('‘날씨 및 시간 배경화면’을 켜세요', '날씨 및 시간 배경화면'),
        ],
      },
      {
        title: '사진에 적용하기',
        steps: [
          longPress('홈 화면의 빈 곳을 길게 누르세요'),
          icon('‘배경화면 및 스타일’을 누르세요', '배경화면 및 스타일', 'photo'),
          button('‘배경화면 변경’을 누르세요', '배경화면 변경'),
          menu('크리에이티브의 ‘날씨 및 시간’을 누르세요', '날씨 및 시간'),
          icon('잠금화면에 쓸 사진을 고르세요', '사진', 'photo'),
          icon('아래 재생 버튼으로 미리 보세요', '재생', 'play'),
          button('위쪽 ‘완료’를 누르세요', '완료'),
        ],
      },
    ],
    tips: [
      '낮에 밖에서 하늘이 나오게 찍은 인물 사진이 잘 어울려요.',
      '일부 날씨만 나타나고, 실제 날씨보다 늦게 바뀔 수 있어요.',
    ],
  },
]
