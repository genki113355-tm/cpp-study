export interface BookItem {
  id: string;
  title: string;
  author: string;
  publisher: string;
  category: 'C++設計バイブル' | 'モダンC++入門' | 'ゲーム設計パターン' | '最適化・低レイヤ';
  tag: string;
  description: string;
  recommendPoint: string;
  isbnOrKeyword: string;
  priceHint?: string;
  icon: string;
}

export interface ServiceAffiliateItem {
  id: string;
  programId?: string;
  name: string;
  category: 'course' | 'career' | 'qual' | 'travel' | 'shopping';
  badge: string;
  description: string;
  priceNote?: string;
  linkUrl: string;
  officialAnchorText?: string;
  trackingPixelUrl?: string;
  icon: string;
  recommendPoint: string;
}

export const AMAZON_ASSOCIATE_TAG = 'shirokumatech00-22';

export const A8_RAKUTEN_BASE_URL =
  'https://rpx.a8.net/svt/ejp?a8mat=4BABTG+1RPEIA+2HOM+6GRMR&rakuten=y&a8ejpredirect=http%3A%2F%2Fhb.afl.rakuten.co.jp%2Fhgc%2F0ea62065.34400275.0ea62066.204f04c0%2Fa26082247997_4BABTG_1RPEIA_2HOM_6GRMR%3Fpc%3D';

export const A8_RAKUTEN_TOP_URL =
  'https://rpx.a8.net/svt/ejp?a8mat=4BABTG+1RPEIA+2HOM+6DZBN&rakuten=y&a8ejpredirect=http%3A%2F%2Fhb.afl.rakuten.co.jp%2Fhgc%2F0ea62065.34400275.0ea62066.204f04c0%2Fa26082247997_4BABTG_1RPEIA_2HOM_6DZBN%3Fpc%3Dhttp%253A%252F%252Fwww.rakuten.co.jp%252F%26m%3Dhttp%253A%252F%252Fm.rakuten.co.jp%252F';

export const A8_RAKUTEN_TOP_PIXEL =
  'https://www18.a8.net/0.gif?a8mat=4BABTG+1RPEIA+2HOM+6DZBN';

export const A8_RAKUTEN_SEARCH_PIXEL =
  'https://www18.a8.net/0.gif?a8mat=4BABTG+1RPEIA+2HOM+6GRMR';

// 【DMMブックス】公式LinkBuilder検索ベースURL（遷移先は https://book.dmm.com/ 配下固定）
export const A8_DMM_BOOKS_BASE_URL =
  'https://px.a8.net/svt/ejp?a8mat=4BIV7T+3LSINM+6HW+3YVLR6&a8ejpredirect=';

export const A8_DMM_BOOKS_PIXEL =
  'https://www10.a8.net/0.gif?a8mat=4BIV7T+3LSINM+6HW+3YVLR6';

export const getDmmBooksSearchUrl = (keyword: string): string =>
  `${A8_DMM_BOOKS_BASE_URL}${encodeURIComponent(`https://book.dmm.com/search/?searchstr=${encodeURIComponent(keyword)}`)}`;

const AMAZON_BOOK_DP_MAP: Record<string, string> = {
  'Effective Modern C++': '4873117364',
  'Game Programming Patterns': '4844338900',
};

export const getAmazonSearchUrl = (keyword: string): string => {
  for (const [needle, asin] of Object.entries(AMAZON_BOOK_DP_MAP)) {
    if (keyword.includes(needle)) {
      return `https://www.amazon.co.jp/dp/${asin}?tag=${AMAZON_ASSOCIATE_TAG}`;
    }
  }
  return `https://www.amazon.co.jp/s?k=${encodeURIComponent(keyword)}&tag=${AMAZON_ASSOCIATE_TAG}`;
};

export const getRakutenSearchUrl = (keyword: string): string => {
  const rawTargetUrl = `https://search.rakuten.co.jp/search/mall/${encodeURIComponent(keyword)}/`;
  return `${A8_RAKUTEN_BASE_URL}${encodeURIComponent(rawTargetUrl)}`;
};

export const CPP_RECOMMENDED_PRODUCTS: BookItem[] = [
  {
    id: 'book-effective-cpp',
    title: 'Effective Modern C++ ― C++11/14を最大限活かす55の技法',
    author: 'Scott Meyers 著',
    publisher: 'オライリー・ジャパン',
    category: 'C++設計バイブル',
    tag: '全世界C++プログラマー必読の金字塔',
    icon: '',
    isbnOrKeyword: 'Effective Modern C++ Scott Meyers',
    priceHint: '定価 ¥4,180',
    description:
      '右辺値参照、ムーブセマンティクス、ラムダ式、スマートポインタ、std::make_uniqueの使い分けなど、モダンC++の最重要イディオムを徹底解説。',
    recommendPoint: 'シロクマ先生激推し！生ポインタやnew/deleteから脱却し、堅牢なオブジェクト指向設計を極めるなら必読だよ。'
  },
  {
    id: 'book-game-programming-patterns',
    title: 'Game Programming Patterns ― ソフトウェア開発の問題解決メニュー',
    author: 'Robert Nystrom 著',
    publisher: 'ボーンデジタル',
    category: 'ゲーム設計パターン',
    tag: 'ゲームループからECSまで動く設計論',
    icon: '',
    isbnOrKeyword: 'Game Programming Patterns ソフトウェア開発の問題解決メニュー',
    priceHint: '定価 ¥4,180',
    description:
      'インベーダーやアクションゲームのアーキテクチャ設計に直結するデザインパターン（Command, Flyweight, State, Component）を平易なC++で図解。',
    recommendPoint: 'ペンギン生徒も愛読！当サイトのインベーダー設計の背景思想がスッキリ理解できる名著っす！'
  },
  {
    id: 'book-cpp20-pocket',
    title: 'Effective Modern C++（日本語版）',
    author: 'Scott Meyers（高木信尚 訳）',
    publisher: 'オライリー・ジャパン',
    category: 'モダンC++入門',
    tag: 'スマートポインタ・ムーブ・型推論の実践42項目',
    icon: '',
    isbnOrKeyword: 'Effective Modern C++ Scott Meyers',
    priceHint: '定番リファレンス（Amazon・楽天）',
    description:
      'unique_ptr / shared_ptr / make_shared・std::move と右辺値参照・auto 型推論・ラムダ式の正しい使い分けを42項目で徹底解説するバイブル。',
    recommendPoint: '古いC++98からモダンC++へ脱皮するなら必携！RAIIと所有権設計の根拠がスッキリ理解できるよ。'
  }
];

export const NEWSLETTER_SAMPLES = [
  {
    day: 'Day 01',
    previewSubject: '【モダンC++即答ドリル Day01】std::unique_ptrの所有権移動と生ポインタの排除',
    sender: 'シロクマ先生（シロクマTech C++設計室）<newsletter@shirokuma-tech.jp>',
    paragraphs: [
      'おはようございます、シロクマ先生です！',
      'モダンC++設計の第1歩は「生ポインタによる所有権管理の完全根絶」です。',
      '単独所有を表す【std::unique_ptr】はコピー不可（Non-copyable）であり、所有権の移譲には必ず【std::move】を使用します。',
      'これによりデストラクタで自動解放され、例外発生時でもメモリリークを100%防ぐRAII原則が達成されます。'
    ],
    quizQuestion: 'Q: std::unique_ptrインスタンスの所有権を別のポインタに移譲する関数は？',
    quizAnswer: 'A: std::move（所有権のムーブセマンティクスによる移動）'
  },
  {
    day: 'Day 02',
    previewSubject: '【モダンC++即答ドリル Day02】std::make_sharedの内部アロケーションと弱参照',
    sender: 'シロクマ先生（シロクマTech C++設計室）<newsletter@shirokuma-tech.jp>',
    paragraphs: [
      'おはようございます！今朝のテーマは共有所有ポインタ「std::shared_ptr」の最適化です。',
      'std::shared_ptr<T>(new T()) と書くと制御ブロックとオブジェクト本体で2回のヒープ割当てが発生します。',
      '一方【std::make_shared<T>()】を使うと、単一の連続メモリブロックに両方を割り当てるためキャッシュ効率とパフォーマンスが大幅に向上します。'
    ],
    quizQuestion: 'Q: shared_ptrでヒープアロケーション回数を1回に抑える生成関数は？',
    quizAnswer: 'A: std::make_shared（制御ブロックと対象オブジェクトを単一確保）'
  },
  {
    day: 'Day 03',
    previewSubject: '【モダンC++即答ドリル Day03】Strategyパターンにおけるstd::functionと仮想関数の選択',
    sender: 'シロクマ先生（シロクマTech C++設計室）<newsletter@shirokuma-tech.jp>',
    paragraphs: [
      'おはようございます！本日は振る舞いを動的に切り替える「Strategyパターン」のC++20設計です。',
      '従来の基底抽象クラスと仮想関数テーブル（vtable）を用いる方法に加え、現代では【std::function】や【ラムダ式】をメンバに保持する軽量Strategy設計が多用されます。',
      'クラス階層を増やさずにインラインで動作を差し替えられる柔軟性がモダンC++の大きな魅力です。'
    ],
    quizQuestion: 'Q: クラス継承を伴わずにラムダ式を戦略として保持する標準ライブラリの型は？',
    quizAnswer: 'A: std::function（汎用関数ラッパー）または関数ポインタ'
  }
];

export const AFFILIATE_ITEMS: ServiceAffiliateItem[] = [
  {
    id: 'a8-audible-cpp',
    programId: 's00000027126001',
    name: 'Amazon Audible（設計書・教養書の耳学習）',
    category: 'course',
    badge: '30日間無料体験',
    description: '通勤・休憩時間にソフトウェア設計論や教養書を耳からインプット。無料期間内の解約もWebから簡単に行えます。',
    priceNote: '初回30日間 ¥0',
    linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BGAV1+584ZXU+5TB0+5Z6WY',
    officialAnchorText: 'Audibleプレミアムプラン 30日間無料体験',
    trackingPixelUrl: 'https://www12.a8.net/0.gif?a8mat=4BGAV1+584ZXU+5TB0+5Z6WY',
    icon: '',
    recommendPoint: 'コードに向き合う以外の時間も学習時間に変えられる、最も続けやすいサブスクだよ！'
  },
  {
    id: 'a8-vps-cpp',
    programId: 's00000001642013',
    name: 'XServer VPS（Linux×GCC実機検証サーバー）',
    category: 'course',
    badge: '実機環境',
    description: 'Ubuntu / AlmaLinux を数分で構築し、C++・CMake・ASan・ソケット通信のLinux実機ビルドを実験できます。',
    priceNote: '国内高速NVMe・SSH即接続',
    linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BIV7T+3F8R02+CO4+25FF82',
    officialAnchorText: 'VPSでいろいろ試すなら『XServer VPS』',
    trackingPixelUrl: 'https://www17.a8.net/0.gif?a8mat=4BIV7T+3F8R02+CO4+25FF82',
    icon: 'VPS',
    recommendPoint: 'ローカル環境を汚さずに Linux 実機テストや常駐プロセスを動かせるのはすごく便利だよ！'
  },
  {
    id: 'a8-career-company-cpp',
    programId: 's00000027288001',
    name: 'キャリアカンパニー（未経験からのIT開発相談）',
    category: 'career',
    badge: '無料相談・未経験OK',
    description: 'スキル構築中〜未経験からのITキャリアを伴走型でサポート。学習したC++や設計力の活かし方を相談できます。',
    priceNote: '相談完全無料',
    linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BGNCK+H9LBM+5UK0+5YJRM',
    officialAnchorText: 'IT業界特化！未経験に徹底的に寄り添う伴走型転職支援サービス【キャリアカンパニー】',
    trackingPixelUrl: 'https://www12.a8.net/0.gif?a8mat=4BGNCK+H9LBM+5UK0+5YJRM',
    icon: '',
    recommendPoint: '独学のゴールが見えにくいときこそ、採用現場が求めるレベル感をプロに聞いてみるのが近道だよ。'
  },
  {
    id: 'a8-rakuten-cpp',
    programId: 's00000011623001',
    name: '楽天市場 C++技術書・キーボード・プログラミング機材',
    category: 'shopping',
    badge: 'ポイント還元',
    description: 'オライリー・技術評論社・インプレス書籍や開発用モニター・メカニカルキーボードをお得に購入。',
    priceNote: '楽天お買い物マラソン・ポイント最大利用',
    linkUrl: A8_RAKUTEN_TOP_URL,
    officialAnchorText: '楽天市場で技術書・機材を探す ↗',
    trackingPixelUrl: A8_RAKUTEN_TOP_PIXEL,
    icon: '',
    recommendPoint: '技術書は定価が高いので、楽天ブックスの買い回りマラソンを活用するのが最安だよ！'
  },
  {
    id: 'a8-strategy-career-cpp',
    programId: 's00000026573001',
    name: '明光キャリアパートナーズ【strategy career】',
    category: 'career',
    badge: 'エンジニアキャリア',
    description: 'C++・低レイヤ・ゲーム/HPC開発スキルを活かしたキャリア相談や納得感重視の転職サポート。',
    priceNote: '無料キャリア相談',
    linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BGNCK+D3K36+5P1E+5YJRM',
    officialAnchorText: '自分らしく働けるエンジニア転職を目指すなら【strategy career】',
    trackingPixelUrl: 'https://www10.a8.net/0.gif?a8mat=4BGNCK+D3K36+5P1E+5YJRM',
    icon: '',
    recommendPoint: 'ゲームエンジンや高速C++実装ができるエンジニアの求人や条件を把握しておくのもおすすめだよ！'
  },
  {
    id: 'a8-sycom-cpp',
    programId: 's00000014633001',
    name: '@Sycom（サイコム）カスタムBTO PC',
    category: 'shopping',
    badge: 'ビルド・GPU開発PC',
    description: 'C++大規模ビルド・LLVM最適化・GPU/CUDA実験向けの静音・高冷却BTOパソコンを細かく構成可能。',
    priceNote: '厳選パーツBTO構成',
    linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BACLE+56Y4QA+34WQ+5YJRM',
    officialAnchorText: 'BTOパソコンのサイコム',
    trackingPixelUrl: 'https://www18.a8.net/0.gif?a8mat=4BACLE+56Y4QA+34WQ+5YJRM',
    icon: '',
    recommendPoint: '並列ビルド（ninja/make -j）を快適にするメニーコアCPU＋大容量メモリ構成ならサイコムが安心だよ！'
  },
  {
    id: 'a8-ozgaming-cpp',
    programId: 's00000027222001',
    name: 'OZ GAMING（ゲーミングBTO PC）',
    category: 'shopping',
    badge: 'ゲーム・3D開発向け',
    description: 'Unreal Engine 5 / DirectX / OpenGL 描画開発や高フレームレート検証にも向くデザインBTOゲーミングPC。',
    priceNote: 'コスパ×デザインBTO',
    linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BACLE+4Y0MNM+5U1O+5YJRM',
    officialAnchorText: 'コスパ×デザインで注目急上昇！BTOゲーミングPC【OZ GAMING】',
    trackingPixelUrl: 'https://www17.a8.net/0.gif?a8mat=4BACLE+4Y0MNM+5U1O+5YJRM',
    icon: '',
    recommendPoint: 'C++で2D/3Dゲームやシェーダを書くなら GPU 搭載BTOも比較候補に入れてみよう！'
  }
];
