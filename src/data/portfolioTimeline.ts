export type PortfolioMilestone = {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  category: 'company' | 'education' | 'certificate' | 'global' | 'project';
  chapterTheme: 'campus' | 'office' | 'australia' | 'lab' | 'modern' | 'contact';
  summary: string;
  details: string[];
  skills: string[];
  ko?: {
    title: string;
    subtitle: string;
    summary: string;
    details: string[];
  };
};

export type PersonalProject = {
  id: string;
  title: string;
  category: string;
  // `web` renders in WEB; `mobile-games` is reserved for the top game strip.
  portfolioGroup: 'web' | 'mobile-games' | 'apps' | 'toss';
  year?: string;
  shortDesc: string;
  githubUrl?: string;
  demoUrl?: string;
  tags: string[];
  isPrivateRepo?: boolean;
  process: {
    background: string;
    architecture: string;
    troubleshooting: string;
    outcome: string;
  };
  ko: {
    title: string;
    category: string;
    shortDesc: string;
    process: {
      background: string;
      architecture: string;
      troubleshooting: string;
      outcome: string;
    };
  };
};

export const profile = {
  name: 'Backend / Web Developer',
  headline: 'Java web developer with operational stability and improvement experience',
  location: 'Seoul, South Korea',
  experience: '6+ years',
  contact: {
    email: 'bible_kim@nate.com',
    note: 'Open to backend and web roles in Seoul and employer-sponsored opportunities in Australia.'
  },
  links: [
    { label: 'Aussie Pus Studio', url: 'https://aussie-pus.pages.dev/' },
    { label: 'GitHub', url: 'https://github.com/amaranth92' }
  ],
  ko: {
    name: '백엔드 / 웹 개발자',
    headline: '운영 안정성과 개선 경험을 갖춘 Java 웹개발자',
    location: '서울, 대한민국',
    experience: '총 경력 6년 이상',
    contactNote: '서울의 백엔드·웹 직무와 호주 기업의 비자 스폰서 채용 기회를 희망합니다.'
  }
};

export const personalProjects: PersonalProject[] = [
  {
    id: 'aussie-pus',
    year: '2026',
    title: 'Aussie Pus Studio',
    category: 'Independent App & Game Studio',
    portfolioGroup: 'web',
    shortDesc: 'An independent studio publishing mobile games and practical apps.',
    demoUrl: 'https://aussie-pus.pages.dev/',
    tags: ['Mobile Games', 'Apps', 'Product Development'],
    isPrivateRepo: true,
    process: {
      background: 'Built to develop and share independent game and app ideas outside enterprise work.',
      architecture: 'Brings mobile games and practical tools together on a public studio website.',
      troubleshooting: 'Presents products by category with direct links to their store pages.',
      outcome: 'Published a studio site showcasing mobile games, an AI app, and desktop and mobile utilities.'
    },
    ko: {
      title: 'Aussie Pus Studio',
      category: '개인 앱·게임 스튜디오',
      shortDesc: '모바일 게임과 실용 앱을 개발하고 소개하는 개인 스튜디오입니다.',
      process: {
        background: '업무 외에 게임과 앱 아이디어를 직접 개발하고 공유하기 위해 만들었습니다.',
        architecture: '모바일 게임과 실용 도구를 공개 스튜디오 웹사이트에서 함께 소개합니다.',
        troubleshooting: '제품을 분류하고 각 스토어 페이지로 바로 연결했습니다.',
        outcome: '모바일 게임, AI 앱, 데스크톱 및 모바일 유틸리티를 소개하는 스튜디오 사이트를 운영합니다.'
      }
    }
  },
  {
    id: 'neon-tower',
    year: '2026',
    title: 'Neon Tower',
    category: 'Mobile Arcade Game',
    portfolioGroup: 'mobile-games',
    shortDesc: 'A one-tap arcade game about stacking neon blocks as high as possible.',
    demoUrl: 'https://apps.apple.com/kr/app/neon-tower-space-builder/id6759367969',
    tags: ['Arcade', 'Mobile', 'One Tap'],
    process: {
      background: 'Built as a quick arcade challenge with a clear goal and short sessions.',
      architecture: 'Used a lightweight touch-first game loop with timing-based stacking.',
      troubleshooting: 'Tuned the input window and feedback so each miss feels readable.',
      outcome: 'Released a compact neon tower game for mobile play.'
    },
    ko: {
      title: 'Neon Tower',
      category: '모바일 아케이드 게임',
      shortDesc: '네온 블록을 최대한 높이 쌓는 원탭 아케이드 게임입니다.',
      process: {
        background: '짧은 세션에 맞는 명확한 목표의 아케이드 게임으로 만들었습니다.',
        architecture: '타이밍 기반의 터치 중심 게임 루프를 사용했습니다.',
        troubleshooting: '실패 원인을 바로 알 수 있도록 입력 판정과 피드백을 조정했습니다.',
        outcome: '모바일에서 즐길 수 있는 네온 타워 게임으로 출시했습니다.'
      }
    }
  },
  {
    id: 'neon-bricks',
    year: '2026',
    title: 'Neon Bricks',
    category: 'Mobile Arcade Game',
    portfolioGroup: 'mobile-games',
    shortDesc: 'A neon brick-breaker game where every shot changes the next move.',
    demoUrl: 'https://apps.apple.com/kr/app/neon-bricks-infinite-blast/id6759252636',
    tags: ['Arcade', 'Brick Breaker', 'Mobile'],
    process: {
      background: 'Reworked the classic brick-breaker loop into a bright, replayable mobile game.',
      architecture: 'Combined simple aiming, bounce physics, and score-focused progression.',
      troubleshooting: 'Adjusted bounce angles and touch aiming for small-screen control.',
      outcome: 'Published an accessible neon arcade game with quick replay loops.'
    },
    ko: {
      title: 'Neon Bricks',
      category: '모바일 아케이드 게임',
      shortDesc: '한 번의 발사가 다음 움직임을 바꾸는 네온 벽돌깨기 게임입니다.',
      process: {
        background: '고전 벽돌깨기를 밝고 반복 플레이하기 좋은 모바일 게임으로 다듬었습니다.',
        architecture: '조준, 반사 물리, 점수 중심 진행을 간단한 흐름으로 묶었습니다.',
        troubleshooting: '작은 화면에서도 조작하기 쉽도록 반사각과 터치 조준을 조정했습니다.',
        outcome: '짧게 반복해서 즐길 수 있는 네온 아케이드 게임으로 출시했습니다.'
      }
    }
  },
  {
    id: 'arcflare',
    year: '2026',
    title: 'Neon Drift: Arcflare',
    category: 'Mobile Survival Arcade',
    portfolioGroup: 'mobile-games',
    shortDesc: 'A neon survival ride where drifting through hazards is the whole challenge.',
    demoUrl: 'https://apps.apple.com/no/app/neon-drift-arcflare/id6768177224',
    tags: ['Arcade', 'Drift', 'Survival'],
    process: {
      background: 'Created a fast arcade game around drifting, dodging, and chasing a high score.',
      architecture: 'Built the loop around continuous movement, hazard timing, and score pressure.',
      troubleshooting: 'Balanced speed and obstacle spacing so the game stays tense but readable.',
      outcome: 'Released a neon drift game designed for short, repeatable runs.'
    },
    ko: {
      title: 'Neon Drift: Arcflare',
      category: '모바일 서바이벌 아케이드',
      shortDesc: '장애물을 피하며 드리프트하는 네온 서바이벌 게임입니다.',
      process: {
        background: '드리프트와 회피, 기록 경쟁을 중심으로 빠른 아케이드 게임을 만들었습니다.',
        architecture: '지속 이동, 장애물 타이밍, 점수 압박을 핵심 루프로 구성했습니다.',
        troubleshooting: '긴장감은 유지하면서도 읽기 쉽도록 속도와 장애물 간격을 조절했습니다.',
        outcome: '짧게 반복 도전할 수 있는 네온 드리프트 게임으로 출시했습니다.'
      }
    }
  },
  {
    id: 'car-out-puzzle',
    year: '2026',
    title: 'Car Out Puzzle',
    category: 'Mobile Puzzle Game',
    portfolioGroup: 'mobile-games',
    shortDesc: 'Untangle crowded parking lots by moving every car through the right exit.',
    demoUrl: 'https://apps.apple.com/us/app/car-out-puzzle/id6776967812',
    tags: ['Puzzle', 'Logic', 'Mobile'],
    process: {
      background: 'Turned a familiar parking-lot problem into a compact level-based puzzle.',
      architecture: 'Used grid movement and ordered exits to make every move matter.',
      troubleshooting: 'Kept crowded layouts readable with clear paths and focused feedback.',
      outcome: 'Released a mobile puzzle game built around planning one move ahead.'
    },
    ko: {
      title: 'Car Out Puzzle',
      category: '모바일 퍼즐 게임',
      shortDesc: '주차장의 차를 올바른 출구로 움직여 모두 빼내는 퍼즐 게임입니다.',
      process: {
        background: '익숙한 주차장 문제를 짧은 스테이지 퍼즐로 만들었습니다.',
        architecture: '격자 이동과 출구 순서를 사용해 모든 움직임의 의미를 살렸습니다.',
        troubleshooting: '복잡한 배치도 경로가 잘 보이도록 화면과 피드백을 정리했습니다.',
        outcome: '한 수 앞을 생각하는 모바일 퍼즐 게임으로 출시했습니다.'
      }
    }
  },
  {
    id: 'decernum',
    year: '2026',
    title: 'Decernum',
    category: 'Paid iOS Strategy Game',
    portfolioGroup: 'mobile-games',
    shortDesc: 'A fully offline political strategy game about governing a generation ship.',
    demoUrl: 'https://apps.apple.com/us/app/decernum/id6791876634',
    tags: ['Strategy', 'Offline', 'iOS'],
    process: {
      background: 'Designed a long-form political story where every crisis changes the ship society.',
      architecture: 'Connected founder choices, policy decisions, factions, and multiple endings.',
      troubleshooting: 'Kept a large decision tree understandable through focused event screens.',
      outcome: 'Released a paid offline strategy game with ten possible endings.'
    },
    ko: {
      title: 'Decernum',
      category: '유료 iOS 전략 게임',
      shortDesc: '세대 우주선의 사회를 통치하는 완전 오프라인 정치 전략 게임입니다.',
      process: {
        background: '모든 위기가 우주선 사회를 바꾸는 장편 정치 이야기를 설계했습니다.',
        architecture: '창립자 선택, 정책, 파벌, 다중 엔딩을 하나의 흐름으로 연결했습니다.',
        troubleshooting: '많은 선택지를 집중도 높은 이벤트 화면으로 이해하기 쉽게 정리했습니다.',
        outcome: '10개의 결말을 담은 유료 오프라인 전략 게임으로 출시했습니다.'
      }
    }
  },
  {
    id: 'nagalttae',
    title: 'Nagalttae',
    category: 'Toss In-App Weather Mini App',
    portfolioGroup: 'toss',
    shortDesc: 'Toss In-App weather preparation mini app that recommends what to bring before leaving for work based on location and weather data.',
    githubUrl: 'https://github.com/amaranth92/portfolio-projects/blob/master/docs/nagalttae.md',
    tags: ['Toss In-App', 'React', 'TypeScript', 'Weather API'],
    process: {
      background: 'Built to solve a simple morning problem: checking the weather and remembering items like an umbrella, sunscreen, or mask before leaving.',
      architecture: 'Matched the user location to weather station data, parsed Korea Meteorological Administration API responses, and turned conditions into checklist recommendations.',
      troubleshooting: 'Handled mobile in-app constraints with a short Toss-style flow, haptic feedback, touch sorting, and a daily checklist reset.',
      outcome: 'Created a mobile-first Toss In-App weather mate that turns weather data into immediate commute preparation actions.'
    },
    ko: {
      title: '나갈때',
      category: '토스 인앱 날씨 준비 미니앱',
      shortDesc: '위치와 날씨 데이터를 바탕으로 출근 전 챙길 우산, 선크림, 마스크 같은 준비물을 추천하는 토스 인앱 미니앱입니다.',
      process: {
        background: '바쁜 아침에 날씨를 확인하고 우산, 선크림, 마스크 같은 준비물을 놓치지 않도록 돕기 위해 만들었습니다.',
        architecture: '사용자 위치를 기준으로 가까운 기상청 관측소를 매칭하고, 기상청 API 데이터를 파싱해 날씨 맞춤 체크리스트로 연결했습니다.',
        troubleshooting: '토스 인앱 환경에 맞춰 짧은 흐름, 햅틱 피드백, 터치 정렬, 자정 이후 체크리스트 초기화 같은 모바일 상호작용을 정리했습니다.',
        outcome: '날씨 정보를 출근 전 바로 실행할 수 있는 준비 행동으로 바꾸는 모바일 우선 토스 인앱 서비스를 만들었습니다.'
      }
    }
  },
  {
    id: 'salt-bread-tycoon',
    title: 'Salt Bread Tycoon',
    category: 'Toss In-App Game',
    portfolioGroup: 'toss',
    shortDesc: 'A cozy Toss In-App idle game about growing a tiny salt-bread bakery.',
    tags: ['Toss In-App', 'Game', 'React'],
    process: {
      background: 'Designed as a short, friendly idle-game experience for quick mobile sessions.',
      architecture: 'Built around simple tap, upgrade, and passive-growth interactions that fit an in-app flow.',
      troubleshooting: 'Kept the loop readable on small screens by prioritizing one primary action and compact feedback.',
      outcome: 'Created a lightweight bakery game concept that is easy to understand in a few seconds.'
    },
    ko: {
      title: '소금빵 키우기',
      category: '토스 인앱 게임',
      shortDesc: '작은 소금빵 가게를 키워가는 아기자기한 토스 인앱 방치형 게임입니다.',
      process: {
        background: '짧은 모바일 세션에 맞는 친근한 방치형 게임 경험으로 기획했습니다.',
        architecture: '탭, 업그레이드, 자동 성장 중심의 간단한 상호작용으로 인앱 흐름에 맞췄습니다.',
        troubleshooting: '작은 화면에서도 핵심 행동과 보상 피드백이 바로 보이도록 화면을 단순화했습니다.',
        outcome: '몇 초 안에 규칙을 이해할 수 있는 가벼운 베이커리 게임 콘셉트를 만들었습니다.'
      }
    }
  },
  {
    id: 'summer-sound',
    title: 'Summer Sound',
    category: 'Toss In-App Experience',
    portfolioGroup: 'toss',
    shortDesc: 'A small Toss In-App sound experience for capturing the mood of a bright summer day.',
    tags: ['Toss In-App', 'Audio UI', 'React'],
    process: {
      background: 'Created as a calm, lightweight mobile experience instead of another utility-heavy screen.',
      architecture: 'Combined a focused visual, a short audio interaction, and a simple replay-first flow.',
      troubleshooting: 'Reduced the interface to clear play and pause states so the experience stays approachable.',
      outcome: 'Produced a compact audio-led concept that works naturally inside a mobile mini app.'
    },
    ko: {
      title: '여름소리',
      category: '토스 인앱 콘텐츠',
      shortDesc: '밝은 여름날의 분위기를 담은 작은 토스 인앱 사운드 경험입니다.',
      process: {
        background: '기능을 많이 넣기보다 잠깐 쉬어갈 수 있는 차분한 모바일 경험으로 만들었습니다.',
        architecture: '집중도 높은 화면과 짧은 오디오 상호작용, 다시 듣기 중심의 간단한 흐름을 결합했습니다.',
        troubleshooting: '재생과 일시정지 상태를 명확하게 나눠 처음 사용해도 부담 없도록 정리했습니다.',
        outcome: '모바일 미니앱 안에서 자연스럽게 동작하는 오디오 중심 콘셉트를 구현했습니다.'
      }
    }
  },
  {
    id: 'exiftrail',
    year: '2026',
    title: 'ExifTrail',
    category: 'Android & Web App',
    portfolioGroup: 'apps',
    shortDesc: 'A local-first app that turns GPS-tagged travel photos into animated route videos.',
    githubUrl: 'https://github.com/amaranth92/exiftrail',
    demoUrl: 'https://amaranth92.github.io/exiftrail/',
    tags: ['Android', 'React', 'TypeScript', 'EXIF', 'OpenStreetMap'],
    process: {
      background: 'Created to reconstruct travel routes from photos without maintaining a continuous location history.',
      architecture: 'Reads photo timestamps and GPS locally, sorts route points, draws a map, and exports a vertical video.',
      troubleshooting: 'Skips photos without usable GPS and filters duplicate points and suspicious jumps.',
      outcome: 'Published an open-source web demo and a directly downloadable Android build.'
    },
    ko: {
      title: 'ExifTrail',
      category: '안드로이드·웹 앱',
      shortDesc: 'GPS가 담긴 여행 사진을 바탕으로 이동 경로 영상을 만드는 로컬 우선 앱입니다.',
      process: {
        background: '위치 기록을 계속 수집하지 않고 여행 사진으로 이동 경로를 되살리기 위해 만들었습니다.',
        architecture: '기기에서 사진의 촬영 시각과 GPS를 읽고 경로를 지도에 그려 세로 영상으로 내보냅니다.',
        troubleshooting: 'GPS가 없는 사진은 건너뛰고 중복 지점과 비정상적인 이동을 필터링합니다.',
        outcome: '오픈소스 웹 데모와 직접 다운로드할 수 있는 안드로이드 앱을 공개했습니다.'
      }
    }
  },
  {
    id: 'riprova',
    title: 'Riprova',
    category: 'Singing Practice App',
    portfolioGroup: 'apps',
    shortDesc: 'A singing practice app for slowing accompaniment, looping passages, changing key, and recording.',
    demoUrl: 'https://apps.apple.com/us/app/riprova/id6821969350',
    tags: ['iOS', 'Audio', 'Music Practice'],
    process: {
      background: 'Created to help singers practice difficult passages at their own pace.',
      architecture: 'Combines tempo adjustment, passage loops, transposition, and recording in a practice workflow.',
      troubleshooting: 'Supports slower practice while keeping the accompaniment at the same pitch.',
      outcome: 'Available on the App Store for iPhone and iPad.'
    },
    ko: {
      title: 'Riprova',
      category: '노래 연습 앱',
      shortDesc: '반주 속도 조절, 구간 반복, 키 변경, 녹음을 지원하는 노래 연습 앱입니다.',
      process: {
        background: '어려운 구간을 각자의 속도에 맞춰 반복 연습할 수 있도록 만들었습니다.',
        architecture: '속도 조절, 구간 반복, 조옮김, 녹음을 하나의 연습 흐름으로 묶었습니다.',
        troubleshooting: '음높이를 유지한 채 반주를 느리게 재생할 수 있습니다.',
        outcome: 'iPhone과 iPad용 앱으로 App Store에 공개했습니다.'
      }
    }
  },
  {
    id: 'fierrito',
    title: 'Fierrito',
    category: 'Workout Log App',
    portfolioGroup: 'apps',
    shortDesc: 'An offline workout log with training programs, progress charts, and file backup.',
    demoUrl: 'https://apps.apple.com/us/app/fierrito-workout-log/id6828898749',
    tags: ['iOS', 'Fitness', 'Offline'],
    process: {
      background: 'Built as a simple way to record and follow strength training.',
      architecture: 'Combines workout programs, automatic progression, charts, and file backup.',
      troubleshooting: 'Keeps the workout log usable offline without requiring an account.',
      outcome: 'Available on the App Store for iPhone and iPad.'
    },
    ko: {
      title: 'Fierrito',
      category: '운동 기록 앱',
      shortDesc: '운동 프로그램, 진행 차트, 파일 백업을 지원하는 오프라인 운동 기록 앱입니다.',
      process: {
        background: '근력 운동을 간단히 기록하고 꾸준히 이어갈 수 있도록 만들었습니다.',
        architecture: '운동 프로그램, 자동 중량 진행, 차트, 파일 백업을 결합했습니다.',
        troubleshooting: '계정 없이 오프라인에서도 운동을 기록할 수 있도록 구성했습니다.',
        outcome: 'iPhone과 iPad용 앱으로 App Store에 공개했습니다.'
      }
    }
  },
  {
    id: 'photo-weave',
    title: 'PhotoWeave Resize Stitch',
    category: 'Mac App',
    portfolioGroup: 'apps',
    shortDesc: 'A simple Mac utility for resizing and stitching images into clean, share-ready layouts.',
    demoUrl: 'https://apps.apple.com/us/app/photoweave-resize-stitch/id6788288348?mt=12',
    tags: ['Mac App', 'Photo Tool', 'Utility'],
    process: {
      background: 'Built to make image resizing and stitching faster than using a full editing suite.',
      architecture: 'Focused the workflow on selecting images, choosing a layout, and exporting the final composition.',
      troubleshooting: 'Kept controls compact so common photo layout tasks stay quick and predictable.',
      outcome: 'Published a focused resize-and-stitch utility for clean image layouts.'
    },
    ko: {
      title: 'PhotoWeave Resize Stitch',
      category: 'Mac 앱',
      shortDesc: '이미지를 빠르게 리사이즈하고 이어 붙여 공유하기 좋은 레이아웃으로 만드는 Mac 유틸리티입니다.',
      process: {
        background: '무거운 이미지 편집 도구 없이 사진 크기 조정과 이어 붙이기를 빠르게 처리하기 위해 만들었습니다.',
        architecture: '이미지 선택, 레이아웃 설정, 최종 결과 내보내기로 흐름을 단순화했습니다.',
        troubleshooting: '자주 쓰는 사진 배치 작업을 예측 가능하게 처리하도록 조작 요소를 간결하게 구성했습니다.',
        outcome: '깔끔한 이미지 레이아웃을 만드는 리사이즈·스티치 전용 유틸리티로 출시했습니다.'
      }
    }
  },
  {
    id: 'premium-qr-generator',
    title: 'Premium QR Generator',
    category: 'Web App',
    portfolioGroup: 'web',
    shortDesc: 'A focused web tool for creating polished QR codes quickly and exporting them for real use.',
    demoUrl: 'https://premium-qr-generator.pages.dev/',
    tags: ['Web App', 'QR', 'Cloudflare Pages'],
    process: {
      background: 'Created a lightweight QR workflow for people who need a usable result without a complex design tool.',
      architecture: 'Kept generation, preview, and export in one responsive browser flow.',
      troubleshooting: 'Prioritized readable output and a short path from input to downloadable QR code.',
      outcome: 'Delivered a focused QR generator that works directly in the browser.'
    },
    ko: {
      title: 'Premium QR Generator',
      category: '웹 앱',
      shortDesc: '실제로 사용할 수 있는 깔끔한 QR 코드를 빠르게 만들고 내보내는 웹 도구입니다.',
      process: {
        background: '복잡한 디자인 도구 없이 바로 쓸 수 있는 QR 결과물을 만들기 위해 구성했습니다.',
        architecture: '생성, 미리보기, 내보내기를 하나의 반응형 브라우저 흐름으로 묶었습니다.',
        troubleshooting: '입력부터 다운로드까지의 단계를 줄이고 QR 가독성을 우선했습니다.',
        outcome: '브라우저에서 바로 사용할 수 있는 집중형 QR 생성기를 완성했습니다.'
      }
    }
  },
  {
    id: 'smart-text-analyzer',
    title: 'Smart Text Analyzer',
    category: 'Web App',
    portfolioGroup: 'web',
    shortDesc: 'A multilingual word-count and readability analyzer with autosave and SEO-friendly workflows.',
    demoUrl: 'https://smart-text-analyzer.pages.dev/',
    tags: ['Web App', 'Text Analysis', 'Multilingual'],
    process: {
      background: 'Built for writers and teams that need quick text length and legibility checks while drafting.',
      architecture: 'Combined live text metrics, readability feedback, autosave, and responsive browser UI.',
      troubleshooting: 'Handled multilingual text and kept feedback visible without interrupting the writing flow.',
      outcome: 'Created a practical browser-based analyzer for everyday writing checks.'
    },
    ko: {
      title: 'Smart Text Analyzer',
      category: '웹 앱',
      shortDesc: '자동 저장과 다국어 분석을 지원하는 단어 수·텍스트 가독성 분석 웹 도구입니다.',
      process: {
        background: '글을 작성하면서 빠르게 분량과 읽기 쉬운 정도를 확인하려는 사용자를 위해 만들었습니다.',
        architecture: '실시간 텍스트 지표, 가독성 피드백, 자동 저장, 반응형 브라우저 UI를 결합했습니다.',
        troubleshooting: '다국어 텍스트를 처리하면서도 작성 흐름을 끊지 않도록 피드백 위치를 정리했습니다.',
        outcome: '일상적인 글쓰기 점검에 바로 쓸 수 있는 브라우저 분석 도구를 만들었습니다.'
      }
    }
  },
  {
    id: 'photo-sorter',
    title: 'Photo EXIF Sorter',
    category: 'Automation Tool',
    portfolioGroup: 'apps',
    shortDesc: 'Python tool that sorts 10,000+ travel photos by date and location using EXIF metadata.',
    githubUrl: 'https://github.com/amaranth92/portfolio-projects/blob/master/docs/photo-exif-sorter.md',
    tags: ['Python', 'EXIF', 'File I/O', 'Automation'],
    process: {
      background: 'Created after world travel produced a large photo archive that was too slow to organize manually.',
      architecture: 'Read EXIF timestamps and GPS metadata, then generated folder structures based on configurable rules.',
      troubleshooting: 'Handled missing metadata with fallback dates and duplicate checks to avoid accidental data loss.',
      outcome: 'Reduced a repetitive photo-cleanup task from manual sorting to a reusable automation workflow.'
    },
    ko: {
      title: '사진 EXIF 자동 분류 프로그램',
      category: '자동화 도구',
      shortDesc: '여행 사진 10,000장 이상을 EXIF 날짜와 위치 기준으로 자동 분류하는 Python 도구입니다.',
      process: {
        background: '세계여행 중 쌓인 대량의 사진을 수작업으로 정리하기 어려워 직접 만들었습니다.',
        architecture: 'EXIF의 촬영 시간과 GPS 정보를 읽고, 사용자가 정한 규칙에 맞춰 폴더 구조를 생성했습니다.',
        troubleshooting: '메타데이터가 없거나 손상된 파일은 파일 날짜와 중복 검사를 활용해 데이터 손실 없이 처리했습니다.',
        outcome: '반복적인 사진 정리 작업을 재사용 가능한 자동화 흐름으로 줄였습니다.'
      }
    }
  },
  {
    id: 'decody',
    title: 'Decody',
    category: 'AI Application',
    portfolioGroup: 'apps',
    shortDesc: 'An AI app that turns short dog and cat videos into playful behavior interpretations and subtitle videos.',
    demoUrl: 'https://apps.apple.com/us/app/decody/id6772096845',
    githubUrl: 'https://github.com/amaranth92/portfolio-projects/blob/master/docs/decody.md',
    tags: ['AI', 'Pet Behavior', 'Video', 'Subtitles'],
    process: {
      background: 'Started as a practical AI product idea from Aussie Pus Studio: making pet behavior easier for owners to understand.',
      architecture: 'Analyzes a selected short video segment and presents an AI-assisted interpretation as a subtitle video.',
      troubleshooting: 'Focused on keeping the output understandable instead of technical, so users can quickly read or reuse the result.',
      outcome: 'Published an app for playful, reference-only interpretations of visible dog and cat behavior.'
    },
    ko: {
      title: 'Decody',
      category: 'AI 앱',
      shortDesc: '짧은 강아지·고양이 영상을 재미있는 AI 행동 해석과 자막 영상으로 만드는 앱입니다.',
      process: {
        background: 'Aussie Pus Studio에서 반려동물의 행동을 보호자가 더 쉽게 이해할 수 있도록 만든 AI 제품 아이디어입니다.',
        architecture: '선택한 짧은 영상 구간을 분석하고 AI가 보조한 해석을 자막 영상으로 제공합니다.',
        troubleshooting: '기술적인 설명보다 사용자가 바로 이해하고 활용할 수 있는 문장과 결과물에 집중했습니다.',
        outcome: '강아지와 고양이의 보이는 행동을 재미로 해석해 보여주는 앱으로 공개했습니다.'
      }
    }
  }
];

export const portfolioTimeline: PortfolioMilestone[] = [
  {
    id: 'education',
    year: '2011-2017',
    title: 'Korea National University of Transportation',
    subtitle: 'Computer Information Engineering',
    category: 'education',
    chapterTheme: 'campus',
    summary: 'Graduated from the Uiwang campus and built the foundation for Java, web, and database development.',
    details: [
      'Graduation project: presidential pledge matching web page.',
      'Database practice project: presidential pledge comparison web page.',
      'GPA 3.2 / 4.5.'
    ],
    skills: ['Java', 'JSP', 'Servlet', 'SQL'],
    ko: {
      title: '한국교통대학교',
      subtitle: '컴퓨터정보공학과',
      summary: '의왕캠퍼스 컴퓨터정보공학과를 졸업하며 Java, 웹, 데이터베이스 개발 기반을 다졌습니다.',
      details: ['졸업 작품으로 대선 공약 매칭 웹페이지를 개발했습니다.', '데이터베이스 실습 작품으로 대선 공약 비교 웹페이지를 만들었습니다.', '학점 3.2 / 4.5.']
    }
  },
  {
    id: 'training',
    year: '2016-2017',
    title: 'Certification & Java Web/App Training',
    subtitle: 'Engineer Information Processing / Java Smart Web&App',
    category: 'certificate',
    chapterTheme: 'campus',
    summary: 'Earned Engineer Information Processing certification and completed intensive Java web/app training.',
    details: [
      'Studied Java, database concepts, HTML5, CSS, JavaScript, jQuery, and Ajax.',
      'Built board-style web applications with JSP, Servlet, and Spring Framework.',
      'Earned a class 1 ordinary driver license.'
    ],
    skills: ['Engineer Information Processing', 'HTML5', 'JavaScript', 'jQuery', 'Ajax', 'Spring'],
    ko: {
      title: '자격증 및 Java 웹/앱 교육',
      subtitle: '정보처리기사 / Java 스마트 융합 웹&앱 과정',
      summary: '정보처리기사를 취득하고 Java 웹/앱 개발자 전문과정을 수료했습니다.',
      details: ['Java, 데이터베이스, HTML5, CSS, JavaScript, jQuery, Ajax를 학습했습니다.', 'JSP, Servlet, Spring Framework 기반 게시판 프로젝트를 구현했습니다.', '1종보통운전면허를 취득했습니다.']
    }
  },
  {
    id: 'bogosys',
    year: '2017-2019',
    title: 'Bogo Information System',
    subtitle: 'Application Developer, LG U+ Project',
    category: 'company',
    chapterTheme: 'office',
    summary: 'Developed shared modules and enterprise screens for an LG U+ project.',
    details: [
      'Implemented screens with Java, JavaScript, and WebSquare.',
      'Worked with other teams to analyze and reflect requirements.',
      'Managed source control with Sourcetree and Git.'
    ],
    skills: ['Java', 'JavaScript', 'WebSquare', 'Git', 'Sourcetree'],
    ko: {
      title: '보고정보시스템',
      subtitle: '응용개발팀 사원, LG U+ 프로젝트',
      summary: 'LG U+ 프로젝트에서 공통 모듈과 업무 화면 개발을 담당했습니다.',
      details: ['Java, JavaScript, WebSquare로 화면을 구현했습니다.', '다른 팀과 협업해 요구사항을 분석하고 반영했습니다.', 'Sourcetree와 Git으로 소스 형상 관리를 수행했습니다.']
    }
  },
  {
    id: 'careercare',
    year: '2019-2023',
    title: 'CareerCare R&D Institute',
    subtitle: 'Senior Researcher, CANDI & BusinessPeople',
    category: 'company',
    chapterTheme: 'office',
    summary: 'Maintained CANDI, migrated legacy .NET/C# work to Java, and developed BusinessPeople web/app features.',
    details: [
      'Maintained internal CANDI systems and converted .NET/C# code paths to Java.',
      'Developed and deployed BusinessPeople web/app services with Java, MSSQL, and AWS.',
      'Handled SEO work, sitemap management, PHP homepage maintenance, and deployment operations.'
    ],
    skills: ['Java', 'C#', '.NET', 'MSSQL', 'AWS', 'SEO', 'PHP'],
    ko: {
      title: '커리어케어',
      subtitle: '정보기술연구소 책임연구원',
      summary: 'CANDI 시스템 유지보수, .NET/C# 기반 기능의 Java 전환, 비즈니스피플 웹/앱 개발과 AWS 배포를 수행했습니다.',
      details: ['사내 CANDI 시스템을 유지보수하고 신규 기능을 Java로 개발했습니다.', '비즈니스피플 웹/앱을 Java, MSSQL, AWS 기반으로 개발 및 배포했습니다.', 'SEO, 사이트맵, PHP 공식 홈페이지 유지보수도 함께 수행했습니다.']
    }
  },
  {
    id: 'australia',
    year: '2023-2024',
    title: 'Australia Perth Global Experience',
    subtitle: 'Uber Eats / Uber Driver',
    category: 'global',
    chapterTheme: 'australia',
    summary: 'Built adaptability, self-management, and customer communication experience while working independently in Perth.',
    details: [
      'Worked as an Uber Eats and Uber Driver in Perth for 10 months.',
      'Traveled around the world for about one year, including Patagonia, and built a broader global perspective.',
      'Strengthened practical English communication and customer response skills.',
      'Built personal automation projects during travel and daily life.'
    ],
    skills: ['Global Mindset', 'English Communication', 'Self-Management', 'World Travel', 'Automation'],
    ko: {
      title: '호주 퍼스 해외 경험',
      subtitle: 'Uber Eats / Uber Driver / 세계여행',
      summary: '호주 퍼스에서 자율적으로 일하고 약 1년간 세계여행을 하며 적응력, 자기관리, 글로벌 감각을 쌓았습니다.',
      details: ['10개월 동안 Uber Eats 및 Uber Driver로 활동했습니다.', '파타고니아를 포함해 약 1년간 세계여행을 하며 시야를 넓혔습니다.', '실전 영어 커뮤니케이션과 고객 응대 경험을 쌓았습니다.', '여행과 생활 속 불편함을 해결하는 개인 자동화 프로젝트를 진행했습니다.']
    }
  },
  {
    id: 'ourcom',
    year: '2025',
    title: 'Ourcom',
    subtitle: 'SK hynix Ethics Management System',
    category: 'company',
    chapterTheme: 'modern',
    summary: 'Built backend workflows and multilingual web screens for SK hynix ethics management work.',
    details: [
      'Implemented report submission, approval process, and administration logic with Java and Oracle.',
      'Designed SQL for report data management.',
      'Built multilingual frontend screens with Thymeleaf and managed code with SVN.'
    ],
    skills: ['Java', 'Oracle', 'Thymeleaf', 'SQL', 'SVN', 'IntelliJ'],
    ko: {
      title: '아워콤',
      subtitle: 'SK하이닉스 윤리경영업무 시스템',
      summary: 'SK하이닉스 윤리경영업무 시스템에서 제보 접수, 승인, 관리 기능을 개발했습니다.',
      details: ['Java와 Oracle 기반 백엔드 로직을 구현했습니다.', '제보 데이터 관리를 위한 DB 설계와 SQL을 작성했습니다.', 'Thymeleaf 다국어 화면과 SVN 형상 관리를 수행했습니다.']
    }
  },
  {
    id: 'inhouse',
    year: '2026',
    title: 'InhouseSoft',
    subtitle: 'DSIMS Platform, Spring Boot + React',
    category: 'company',
    chapterTheme: 'modern',
    summary: 'Improved pharmaceutical safety card, archive, and digital document features in a Spring Boot + React platform.',
    details: [
      'Operated and improved drug safety card issuance, search, and management functions.',
      'Developed document classification, registration, disposal management, and external viewing workflows.',
      'Improved 20,000 to 50,000 row Excel upload OutOfMemory and timeout issues with POI Streaming API and PostgreSQL COPY.'
    ],
    skills: ['Spring Boot', 'React', 'Vite', 'PostgreSQL', 'POI Streaming', 'COPY'],
    ko: {
      title: '인하우스소프트',
      subtitle: 'DSIMS 플랫폼, Spring Boot + React',
      summary: 'Spring Boot + React 기반 DSIMS 플랫폼에서 의약품안전카드, 문서고, 전자문서 핵심 기능을 운영 및 개선했습니다.',
      details: ['의약품안전카드 발급 상태 관리 로직과 조회, 관리 기능을 개선했습니다.', '문서분류, 문서등록, 파기관리, 외부열람 흐름을 개발했습니다.', 'POI Streaming API와 PostgreSQL COPY로 2만-5만 건 Excel 업로드의 OutOfMemory 및 타임아웃 문제를 개선했습니다.']
    }
  },
  {
    id: 'yeshin',
    year: '2026.08-present',
    title: 'YESHIN (예신정보기술)',
    subtitle: 'Manager, Spatial Information Quality Management Service Project',
    category: 'company',
    chapterTheme: 'modern',
    summary: 'Currently working on a project for the Spatial Information Quality Management Service.',
    details: ['Manager at YESHIN (예신정보기술), working on the Spatial Information Quality Management Service project.'],
    skills: ['Web Development'],
    ko: {
      title: '예신정보기술',
      subtitle: '과장, 공간정보품질관리원 프로젝트',
      summary: '공간정보품질관리원 프로젝트에 참여하고 있습니다.',
      details: ['예신정보기술 과장으로 공간정보품질관리원 프로젝트에 참여하고 있습니다.']
    }
  },
  {
    id: 'contact',
    year: 'Contact',
    title: 'Contact & Summary',
    subtitle: 'Backend / Web Developer',
    category: 'project',
    chapterTheme: 'contact',
    summary: 'Open to backend and web roles in Seoul and employer-sponsored opportunities in Australia.',
    details: [
      'Core stack: Java, Spring Boot, React, JavaScript, MyBatis, MSSQL, Oracle, PostgreSQL, AWS.',
      'GitHub: https://github.com/amaranth92',
      'Aussie Pus Studio: https://aussie-pus.pages.dev/'
    ],
    skills: ['Java', 'Spring Boot', 'React', 'AWS', 'PostgreSQL', 'GitHub'],
    ko: {
      title: '연락 및 요약',
      subtitle: '백엔드 / 웹 개발자',
      summary: '서울의 백엔드·웹 직무와 호주 기업의 비자 스폰서 채용 기회를 희망합니다.',
      details: ['주요 스택: Java, Spring Boot, React, JavaScript, MyBatis, MSSQL, Oracle, PostgreSQL, AWS.', 'GitHub: https://github.com/amaranth92', 'Aussie Pus Studio: https://aussie-pus.pages.dev/']
    }
  }
];
