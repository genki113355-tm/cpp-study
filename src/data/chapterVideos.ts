import { CourseTrack } from '../types/curriculum';

export interface ChapterVideoInfo {
  id: string;
  title: string;
  badge: string;
  isShort?: boolean;
  upcomingShort?: {
    id: string;
    label: string;
    publishAt: string;
  };
}

const SHORT_RAII: ChapterVideoInfo = {
  id: '2d99sXGbfQ4',
  title: 'C++メモリ管理の正解「RAII」！delete漏れリークを防ぐ生存設計を1分で図解',
  badge: '🎬 1分図解 YouTube Shorts',
  isShort: true,
};

const SHORT_UNIQUE_PTR: ChapterVideoInfo = {
  id: 'qCUJmcrUN9s',
  title: 'C++所有権の正解「std::unique_ptr」！delete不要＆二重解放ゼロを1分で図解',
  badge: '🎬 1分図解 YouTube Shorts',
  isShort: true,
};

const SHORT_STD_MOVE: ChapterVideoInfo = {
  id: 'lfbfxzR6OY8',
  title: 'std::move(x) は「移動」しない！？正体は型キャスト＆constコピー罠を1分で図解',
  badge: '🎬 1分図解 YouTube Shorts',
  isShort: true,
};

const SERIES_INTRO: ChapterVideoInfo = {
  id: 'By88bUOjJ60',
  title: '【総集編①】C++ 超入門（基礎の土台）7分一気見【ずんだもん解説】',
  badge: '🎬 YouTube ずんだもん解説',
};

const SERIES_CLASSIC_LOW: ChapterVideoInfo = {
  id: 'eRGuPeSUAos',
  title: '【総集編⑤】実務 C++98 基礎・RAII・例外処理（クラス設計と安全リソース管理）',
  badge: '🎬 YouTube ずんだもん解説',
};

const SERIES_CLASSIC_MID: ChapterVideoInfo = {
  id: '2IjgzdXoZKw',
  title: '【総集編⑥】実務 C++98 OOP・テンプレート・STL【ずんだもん解説】',
  badge: '🎬 YouTube ずんだもん解説',
};

const SERIES_CLASSIC_HIGH: ChapterVideoInfo = {
  id: 'zEgEAIkdK2U',
  title: '【総集編⑦】並列処理・POSIX IPC・実務設計＆モダン移行【ずんだもん解説】',
  badge: '🎬 YouTube ずんだもん解説',
};

const SERIES_MODERN: ChapterVideoInfo = {
  id: 'wCk7bgxBAis',
  title: '生ポインタ・スパゲティ卒業！モダン C++（C++11〜20）設計ビフォー／アフター全 8 話',
  badge: '🎬 YouTube ずんだもん解説（全8話）',
};

const SLUG_VIDEO_MAP: Record<string, ChapterVideoInfo> = {
  'chapter-classic-3-dynamic-lifecycle': SHORT_RAII,
  'chapter-modern-1-smart-pointers-raii': SHORT_UNIQUE_PTR,
  'chapter-modern-2-move-semantics': SHORT_STD_MOVE,
  'chapter-modern-5-multithreading': SERIES_CLASSIC_HIGH,
  'chapter-modern-6-string-view': {
    ...SERIES_MODERN,
    upcomingShort: {
      id: 'hetm38F26IU',
      label: '1分図解「string_view 文字化け・ダングリング罠」（2027/01/07 18:00 公開予定）',
      publishAt: '2027-01-07T09:00:00Z',
    },
  },
  'reading-step-4': SERIES_CLASSIC_HIGH,
  'reading-step-6': {
    ...SERIES_CLASSIC_LOW,
    upcomingShort: {
      id: '7OrmzJIcYos',
      label: '1分図解「AddressSanitizer メモリ破壊即特定」（2027/01/01 18:00 公開予定）',
      publishAt: '2027-01-01T09:00:00Z',
    },
  },
  'guide-googletest-tdd': {
    ...SERIES_MODERN,
    upcomingShort: {
      id: 'pqQoIvWRo3g',
      label: '1分図解「GoogleTest EXPECT / ASSERT 罠」（2027/01/04 18:00 公開予定）',
      publishAt: '2027-01-04T09:00:00Z',
    },
  },
  'column-design-patterns': SERIES_CLASSIC_MID,
  'guide-environment-setup': SERIES_INTRO,
  'guide-cpp-syntax-reference': SERIES_CLASSIC_LOW,
  'column-why-cpp-is-hard': SERIES_INTRO,
  'column-why-cpp-is-great': SERIES_INTRO,
};

export function getChapterVideo(slug: string, track?: CourseTrack): ChapterVideoInfo {
  const mapped = SLUG_VIDEO_MAP[slug];
  if (mapped) {
    if (mapped.upcomingShort) {
      const pubMs = Date.parse(mapped.upcomingShort.publishAt);
      if (!Number.isNaN(pubMs) && Date.now() >= pubMs + 120000) {
        return {
          id: mapped.upcomingShort.id,
          title: mapped.upcomingShort.label,
          badge: '🎬 1分図解 YouTube Shorts',
          isShort: true,
        };
      }
    }
    return mapped;
  }

  if (track === 'modern') return SERIES_MODERN;
  if (track === 'classic') {
    const numMatch = slug.match(/chapter-classic-(\d+)-/);
    const num = numMatch ? Number(numMatch[1]) : 1;
    if (num >= 17) return SERIES_CLASSIC_HIGH;
    if (num >= 10) return SERIES_CLASSIC_MID;
    return SERIES_CLASSIC_LOW;
  }
  return SERIES_INTRO;
}
