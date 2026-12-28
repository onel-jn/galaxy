import type { Guide } from '../types'
import { icon, button, menu, turnOn, openGallery, longPress, pullDown } from '../steps'

export const photo: Guide[] = [
  {
    id: 'scan',
    title: '종이 서류 반듯하게 찍기',
    summary: '기울어져도 똑바로 펴줘요',
    icon: 'scan',
    source: 23374,
    keywords: '문서 스캔 서류 영수증 계약서 카메라',
    why: '서류나 영수증을 복사기로 뜬 것처럼 반듯하게 찍어요.',
    parts: [
      {
        title: '이렇게 하세요',
        steps: [
          icon('‘카메라’ 앱을 여세요', '카메라', 'camera'),
          icon('서류를 비추고, 테두리가 표시될 때까지 기다리세요', '서류', 'scan'),
          button('‘스캔’ 버튼을 누르세요', '스캔'),
          button('‘저장’을 누르세요', '저장'),
        ],
      },
      {
        title: '스캔 버튼이 안 나오면',
        steps: [
          menu('‘카메라’ 앱에서 ‘설정’을 여세요', '설정'),
          menu('‘스캔’을 누르세요', '스캔'),
          turnOn('‘문서 스캔’을 켜세요', '문서 스캔'),
        ],
      },
    ],
    tips: [
      '밝은 곳에서, 서류와 색이 다른 바닥에 놓고 찍으면 잘 알아봐요.',
      '신분증이나 통장 사진은 문자로 보내지 마세요.',
    ],
  },

  {
    id: 'trash',
    title: '지운 사진 되살리기',
    summary: '30일 안에는 돌아와요',
    icon: 'trash',
    source: 36956,
    keywords: '삭제 복구 복원 휴지통 갤러리 사진',
    why: '실수로 지운 사진도 휴지통에 30일 동안 남아 있어요.',
    parts: [
      {
        title: '이렇게 하세요',
        steps: [
          openGallery,
          icon('오른쪽 아래 메뉴(≡)를 누르세요', '메뉴', 'menu'),
          menu('‘휴지통’을 누르세요', '휴지통'),
          longPress('되살릴 사진을 길게 누르세요'),
          button('‘복원’을 누르세요', '복원'),
        ],
      },
    ],
    tips: ['30일이 지나면 완전히 지워져요.', '휴지통에서 한 번 더 지우면 되살릴 수 없어요.'],
  },

  {
    id: 'erase',
    title: '사진에서 필요 없는 것 지우기',
    summary: '지나가는 사람도 지워요',
    icon: 'erase',
    source: 1847974,
    keywords: '갤러리 생성형 편집 삭제 사진 지우개',
    why: '사진 속 사람이나 물건을 지우거나 옮길 수 있어요. 빈자리는 자연스럽게 채워져요.',
    parts: [
      {
        title: '이렇게 하세요',
        steps: [
          openGallery,
          icon('고칠 사진을 누르세요', '사진', 'photo'),
          icon('연필 모양 ‘편집’을 누르세요', '편집', 'write'),
          icon('‘생성형 편집’ 아이콘을 누르세요', '생성형 편집', 'star'),
          longPress('지울 것을 선택한 다음, 길게 누르세요'),
          button('지우거나, 손가락으로 옮기거나, 크기를 바꾸세요', '삭제'),
          button('‘생성’을 누르고 잠시 기다리세요', '생성'),
          button('마음에 들면 ‘완료’를 누르세요', '완료'),
        ],
      },
    ],
    tips: ['가끔 엉뚱한 그림이 채워질 수 있어요.', '사진에 따라 만들어지지 않을 때도 있어요.'],
  },

  {
    id: 'suggest',
    title: '흐린 사진 선명하게 만들기',
    summary: '알맞은 보정을 추천해 줘요',
    icon: 'star',
    source: 1848031,
    keywords: '갤러리 리마스터 빛 반사 그림자 보정',
    why: '휴대폰이 사진을 살펴보고 어울리는 보정 방법을 골라줘요.',
    parts: [
      {
        title: '이렇게 하세요',
        steps: [
          openGallery,
          icon('고칠 사진을 누르세요', '사진', 'photo'),
          icon('오른쪽 위 점 세 개를 누르세요', '더보기', 'dots'),
          menu('‘상세정보’를 누르세요', '상세정보'),
          button('추천하는 기능을 누르세요', '리마스터'),
        ],
      },
    ],
    tips: [
      '‘리마스터’는 사진을 더 좋게 다듬어 줘요.',
      '유리에 비친 빛을 없애는 ‘빛 반사 제거’, 그림자를 없애는 ‘그림자 지우기’도 있어요.',
      '추천은 사진마다 다르게 나와요.',
    ],
  },

  {
    id: 'share',
    title: '옆 사람에게 사진 보내기',
    summary: '여러 장도 빠르게',
    icon: 'send',
    source: 1848276,
    keywords: '퀵쉐어 퀵 쉐어 quick share 공유 동영상 전송',
    why: '가까이 있는 갤럭시 휴대폰으로 사진과 동영상을 바로 보낼 수 있어요.',
    need: '두 사람 모두 블루투스와 Quick Share가 켜져 있어야 해요.',
    parts: [
      {
        title: '받을 수 있게 준비하세요',
        steps: [
          pullDown,
          icon('블루투스를 켜세요', '블루투스', 'blue'),
          icon('한 번 더 쓸어내려 ‘Quick Share’를 누르세요', 'Quick Share', 'share'),
          menu('누구에게 받을지 고르고 ‘완료’를 누르세요', '저장된 연락처만'),
        ],
      },
      {
        title: '사진 보내기',
        steps: [
          openGallery,
          icon('보낼 사진을 고르고 ‘공유’를 누르세요', '공유', 'share'),
          button('‘Quick Share’를 누르세요', 'Quick Share'),
          menu('받을 사람의 휴대폰을 누르세요', '받을 사람 휴대폰'),
          button('받는 사람이 ‘수락’을 누르면 끝이에요', '수락'),
        ],
      },
    ],
    tips: [
      '‘모든 사람’으로 바꿔야 할 때는 ‘10분 동안만’을 함께 선택하세요. 모르는 사람이 파일을 보내는 일을 줄일 수 있어요.',
      '멀리 있는 사람에게는 Quick Share 화면의 ‘연락처 보기’에서 사람을 골라 보내세요.',
    ],
  },
]
