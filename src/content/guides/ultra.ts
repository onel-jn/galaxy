import type { Guide } from '../types'
import { button, icon, menu, openSettings, openUsefulFeatures, text, turnOn } from '../steps'

/* S24 울트라에만 있는 기능. 새 글에도 need: ULTRA_ONLY 를 꼭 넣어 주세요. */
const ULTRA_ONLY = 'S24 울트라에서만 돼요. S24와 S24+에는 이 기능이 없어요.'

const pullPen = icon('S펜 끝을 살짝 눌렀다가 빼내세요', 'S펜', 'pen')
const openPenSettings = menu('‘S펜’을 누르세요', 'S펜')
const openAirCommand = icon('펜을 화면에 가까이 대고, 나타난 아이콘을 누르세요', '에어 커맨드', 'star')
const openCamera = icon('‘카메라’ 앱을 여세요', '카메라', 'camera')

const NO_AIR_COMMAND = '펜 메뉴 아이콘이 안 나오면 ‘설정’ → ‘유용한 기능’ → ‘S펜’에서 ‘에어 커맨드’를 켜세요.'

export const ultra: Guide[] = [
  {
    id: 'memo',
    title: '화면을 켜지 않고 메모하기',
    summary: '펜만 빼면 바로 적어요',
    icon: 'note',
    source: 38190,
    keywords: 's펜 울트라 ultra 꺼진 화면 메모 노트 필기 전화번호',
    why: '전화번호나 살 물건을 종이에 적듯 바로 쓸 수 있어요.',
    need: ULTRA_ONLY,
    parts: [
      {
        title: '메모하기',
        steps: [
          text('화면이 꺼져 있을 때 S펜을 빼내세요'),
          icon('검은 화면에 그대로 글씨를 쓰세요', '메모', 'pen'),
          text('다 썼으면 S펜을 다시 끼우세요. 저절로 저장돼요'),
        ],
      },
      {
        title: '적은 메모 다시 보기',
        steps: [
          icon('‘삼성 노트’ 앱을 여세요', '삼성 노트', 'note'),
          menu('방금 쓴 메모를 누르세요', '내 메모'),
        ],
      },
      {
        title: '펜을 빼도 메모가 안 되면',
        steps: [
          openSettings,
          openUsefulFeatures,
          openPenSettings,
          turnOn('‘꺼진 화면 메모’를 켜세요', '꺼진 화면 메모'),
        ],
      },
    ],
    tips: ['S펜은 ‘딸깍’ 소리가 날 때까지 밀어 넣으세요.'],
  },

  {
    id: 'spen',
    title: 'S펜 돋보기로 크게 보기',
    summary: '펜을 대면 글씨가 커져요',
    icon: 'search',
    source: 1855342,
    keywords: 's펜 울트라 ultra 에어 커맨드 돋보기 확대',
    why: '작은 글씨 위에 S펜을 가까이 대면 크게 보여줘요.',
    need: ULTRA_ONLY,
    parts: [
      {
        title: '이렇게 하세요',
        steps: [
          pullPen,
          openAirCommand,
          menu('‘돋보기’를 누르세요', '돋보기'),
          icon('크게 볼 곳에 펜을 가까이 대세요', '돋보기', 'search'),
        ],
      },
    ],
    tips: [NO_AIR_COMMAND, '펜으로 화면을 세게 누르면 펜촉이 상해요.'],
  },

  {
    id: 'pentalk',
    title: '모르는 외국어에 펜 대고 번역하기',
    summary: '단어 뜻이 바로 나와요',
    icon: 'text',
    source: 38854,
    keywords: 's펜 울트라 ultra 번역기 영어 외국어 단어 뜻',
    why: '영어로 된 글을 볼 때 모르는 단어에 펜만 가까이 대면 뜻이 나와요.',
    need: ULTRA_ONLY,
    parts: [
      {
        title: '이렇게 하세요',
        steps: [
          pullPen,
          openAirCommand,
          menu('‘번역기’를 누르세요', '번역기'),
          menu('어느 말을 어느 말로 바꿀지 고르세요', '영어 → 한국어'),
          icon('모르는 단어 위에 펜을 가까이 대세요', '번역기', 'text'),
        ],
      },
    ],
    tips: [NO_AIR_COMMAND, '번역은 조금 틀릴 수 있어요. 약이나 계약 내용은 꼭 다시 확인하세요.'],
  },

  {
    id: 'pencut',
    title: '화면에 글씨 써서 보내기',
    summary: '지도나 사진에 표시해요',
    icon: 'shot',
    source: 1855342,
    keywords: 's펜 울트라 ultra 캡처 후 쓰기 화면 저장 표시 동그라미',
    why: '지도에 만날 곳을 표시하거나, 사진에 글씨를 써서 가족에게 보낼 때 좋아요.',
    need: ULTRA_ONLY,
    parts: [
      {
        title: '이렇게 하세요',
        steps: [
          text('글씨를 쓰고 싶은 화면을 띄우세요'),
          pullPen,
          openAirCommand,
          menu('‘캡처 후 쓰기’를 누르세요', '캡처 후 쓰기'),
          icon('화면 위에 글씨를 쓰거나 그림을 그리세요', '쓰기', 'pen'),
          icon('공유 아이콘을 눌러 보낼 사람을 고르세요', '공유', 'share'),
        ],
      },
    ],
    tips: [NO_AIR_COMMAND, '비밀번호나 계좌번호가 보이는 화면은 보내지 마세요.'],
  },

  {
    id: 'pentype',
    title: '자판 대신 손글씨로 쓰기',
    summary: '쓰면 글자로 바뀌어요',
    icon: 'pen',
    source: 37797,
    keywords: 's펜 울트라 ultra 텍스트 입력 손글씨 키보드 자판 문자',
    why: '자판이 작아서 누르기 힘들 때, 펜으로 쓰면 글자로 바꿔줘요.',
    need: ULTRA_ONLY,
    parts: [
      {
        title: '처음 한 번만 설정하세요',
        steps: [
          openSettings,
          openUsefulFeatures,
          openPenSettings,
          turnOn('‘S펜으로 텍스트 입력’을 켜세요', 'S펜으로 텍스트 입력'),
        ],
      },
      {
        title: '손글씨로 쓰기',
        steps: [
          text('문자나 검색창처럼 글자를 넣는 곳을 여세요'),
          icon('글자를 넣는 칸 위에 펜으로 쓰세요', '손글씨', 'pen'),
          text('글자로 바뀐 내용이 맞는지 확인하세요'),
        ],
      },
    ],
    tips: ['또박또박 쓰면 더 잘 알아봐요.'],
  },

  {
    id: 'pencam',
    title: '멀리서 펜으로 사진 찍기',
    summary: 'S펜이 리모컨이 돼요',
    icon: 'camera',
    source: 1855342,
    keywords: 's펜 울트라 ultra 에어 액션 리모컨 원격 촬영 단체 가족 사진 셀카',
    why: '휴대폰을 세워 두고 펜 버튼만 누르면 찍혀요. 가족이 다 함께 나오는 사진에 좋아요.',
    need: ULTRA_ONLY,
    parts: [
      {
        title: '이렇게 하세요',
        steps: [
          openCamera,
          text('휴대폰을 넘어지지 않게 세워 두세요'),
          pullPen,
          button('펜 옆에 있는 버튼을 한 번 누르세요', 'S펜 버튼'),
        ],
      },
      {
        title: '사진이 안 찍히면',
        steps: [
          text('S펜을 휴대폰에 끼워 잠시 충전하세요'),
          openSettings,
          openUsefulFeatures,
          openPenSettings,
          turnOn('‘에어 액션’을 켜세요', '에어 액션'),
        ],
      },
    ],
    tips: ['너무 멀리 가면 연결이 끊어져요. 펜을 다시 끼우면 연결돼요.'],
  },

  {
    id: 'zoom',
    title: '아주 먼 곳 크게 찍기',
    summary: '100배까지 당겨 찍어요',
    icon: 'eye',
    source: 1921940,
    keywords: '울트라 ultra 줌 확대 망원 100배 스페이스 줌락 달 사진 카메라',
    why: '산꼭대기나 무대 위 사람, 달처럼 먼 것을 크게 찍어요.',
    need: 'S24와 S24+도 확대는 되지만 30배까지예요. 5배 망원 카메라와 100배 확대는 울트라에만 있어요.',
    parts: [
      {
        title: '이렇게 하세요',
        steps: [
          openCamera,
          text('찍을 곳을 비추고, 두 손가락을 화면에 대고 벌려 크게 만드세요'),
          text('구석의 작은 화면을 보면서 찍을 것을 가운데로 맞추세요'),
          text('두 손으로 꼭 잡고 잠깐 가만히 계세요. 작은 화면 테두리가 노랗게 바뀌어요'),
          icon('촬영 버튼을 누르세요', '촬영', 'camera'),
        ],
      },
    ],
    tips: [
      '많이 당길수록 사진이 흐려져요. 10배 정도까지가 보기 좋아요.',
      '가까운 물건은 확대하지 말고 다가가서 찍으세요.',
      '흐리게 나오면 카메라 렌즈를 부드러운 천으로 닦아보세요.',
    ],
  },

  {
    id: 'bigphoto',
    title: '아주 선명한 사진 찍기',
    summary: '2억 화소로 찍어요',
    icon: 'photo',
    source: 1307501,
    keywords: '울트라 ultra 200mp 200m 2억 화소 고해상도 해상도 선명 인화 카메라',
    why: '크게 뽑아서 걸어둘 가족사진이나 풍경을 찍을 때 좋아요.',
    need: '2억 화소 카메라는 S24 울트라에만 있어요.',
    parts: [
      {
        title: '이렇게 하세요',
        steps: [
          openCamera,
          button('촬영 옵션에서 ‘12M’처럼 숫자에 M이 붙은 것을 누르세요', '12M'),
          button('‘200M’을 누르세요', '200M'),
          icon('흔들리지 않게 잡고 촬영 버튼을 누르세요', '촬영', 'camera'),
        ],
      },
    ],
    tips: [
      '사진 용량이 아주 커요. 평소에는 ‘12M’으로 돌려놓으세요.',
      '카카오톡으로 보내면 사진이 아니라 파일로 갈 수 있어요.',
      '밝은 낮에 찍어야 선명해요.',
    ],
  },

  {
    id: 'penfix',
    title: 'S펜이 잘 안 될 때',
    summary: '펜을 다시 연결해요',
    icon: 'help',
    source: 1855342,
    keywords: 's펜 울트라 ultra 고장 연결 초기화 충전 안됨 인식',
    why: '펜 버튼이 안 눌리거나 연결이 자꾸 끊기면 처음 상태로 되돌려 보세요.',
    need: ULTRA_ONLY,
    parts: [
      {
        title: '이렇게 하세요',
        steps: [
          text('S펜을 휴대폰에 끝까지 끼우세요'),
          openSettings,
          openUsefulFeatures,
          openPenSettings,
          icon('오른쪽 위 점 세 개를 누르세요', '더보기', 'dots'),
          menu('‘S펜 초기화’를 누르세요', 'S펜 초기화'),
        ],
      },
    ],
    tips: [
      '초기화가 끝날 때까지 펜을 빼지 마세요.',
      '자석이 달린 케이스나 거치대가 있으면 펜이 잘 안 될 수 있어요.',
      '다른 휴대폰의 S펜은 끼우지 마세요. 빠지지 않거나 고장 날 수 있어요.',
      '배터리가 다 된 펜도 글씨 쓰기는 돼요.',
    ],
  },
]
