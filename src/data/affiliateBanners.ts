export type AffiliateCategory = 'school' | 'career' | 'travel';

export interface A8BannerItem {
  id: string;
  programId?: string;
  category: AffiliateCategory;
  name: string;
  description: string;
  recommendedFor?: string;
  badge?: string;
  linkUrl: string;
  bannerImgUrl: string;
  trackingPixelUrl: string;
  textLinkAnchor?: string;
  textLinkUrl?: string;
  textTrackingPixelUrl?: string;
  width: number;
  height: number;
}

export interface BannerGroup {
  category: AffiliateCategory;
  type?: 'busy' | 'reward'; // 後方互換
  badge: string;
  title: string;
  subtitle: string;
  mascotSpeaker: 'sensei' | 'penguin';
  mascotComment: string;
  banners: A8BannerItem[];
}

// 🎓 ① 学習・耳読・資格（ノンバナー・公式テキストリンク中心）
export const SCHOOL_BANNERS: BannerGroup = {
  category: 'school',
  type: 'busy',
  badge: '学習・耳読・資格サポート',
  title: 'C++設計と並行して効率を上げる耳学習・オンライン講座',
  subtitle: 'まずは無料体験できる耳読書や低額の定額講座から無理なくインプットを増やせます。',
  mascotSpeaker: 'sensei',
  mascotComment:
    '独学でコードを書く時間に加えて、通勤中は音声で設計思想や教養を聴いておくと理解が一段深くなるぞ！',
  banners: [
    {
      id: 'school-audible',
      programId: 's00000027126001',
      category: 'school',
      name: 'Amazon Audible',
      description:
        '技術思考法やエンジニア向け教養書・ビジネス書を通勤や散歩中に音声インプット。無料期間内の解約も簡単です。',
      recommendedFor: 'まずは¥0からスキマ時間の学習密度を上げたい方',
      badge: '30日間無料・耳学習',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BGAV1+584ZXU+5TB0+5Z6WY',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www12.a8.net/0.gif?a8mat=4BGAV1+584ZXU+5TB0+5Z6WY',
      textLinkAnchor: 'Audibleプレミアムプラン 30日間無料体験',
      width: 0,
      height: 0,
    },
    {
      id: 'school-audiobook',
      programId: 's00000015623001',
      category: 'school',
      name: 'audiobook.jp',
      description:
        '国内ビジネス書・勉強法・IT関連オーディオブックが豊富。Audibleと聴きたいラインナップを比較して選べます。',
      recommendedFor: '日本語の技術系ビジネス書・試験対策を聴き放題したい方',
      badge: '国内書籍充実',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BIV7T+3TJ5IQ+3CJQ+5YRHE',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www18.a8.net/0.gif?a8mat=4BIV7T+3TJ5IQ+3CJQ+5YRHE',
      textLinkAnchor: 'オーディオブック聴き放題なら - audiobook.jp',
      width: 0,
      height: 0,
    },
    {
      id: 'school-onsuku',
      programId: 's00000018694001',
      category: 'school',
      name: 'オンスク.JP',
      description:
        '月額定額で情報処理・セキュリティ・ビジネススキル講座が学び放題。通学・通勤中のサブ学習にも便利です。',
      recommendedFor: '情報系資格やIT周辺知識も体系的に動画で押さえたい方',
      badge: '定額ウケホーダイ',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BADDJ+5K1O1E+408S+5YJRM',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www13.a8.net/0.gif?a8mat=4BADDJ+5K1O1E+408S+5YJRM',
      textLinkAnchor: '様々な資格学習が1078円でウケホーダイ！【オンスク.JP】',
      width: 0,
      height: 0,
    },
    {
      id: 'school-deitora',
      programId: 's00000025787001',
      category: 'school',
      name: 'デイトラ',
      description:
        'Webスキル・実践開発をコスパ重視で体系的に学べるオンラインスクール。副業やポートフォリオ制作にも対応。',
      recommendedFor: 'Web系も含めて実践的な制作物を伴走サポートで完成させたい方',
      badge: '実践カリキュラム',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BACLE+3WIBJM+5IZ2+5YRHE',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www12.a8.net/0.gif?a8mat=4BACLE+3WIBJM+5IZ2+5YRHE',
      textLinkAnchor: '『デイトラ』で仕事につながるWebスキルを身につけよう！',
      width: 0,
      height: 0,
    },
  ],
};

// 💼 ② C++・ITキャリア・転職相談（段階別に最適化）
export const CAREER_BANNERS: BannerGroup = {
  category: 'career',
  badge: 'エンジニア転職・市場価値チェック',
  title: 'C++・オブジェクト指向スキルを仕事と年収へ繋げる厳選サポート',
  subtitle:
    '未経験・学習中から始める伴走支援と、ゲーム・メーカー・ITハイクラス向けのキャリア相談を用途別に整理しました。',
  mascotSpeaker: 'penguin',
  mascotComment:
    'ポインタやRAII設計が分かってきたら強みになるっす！今のレベルに合う相談先を1つ覗いて市場感覚を掴みましょう〜！',
  banners: [
    {
      id: 'career-company',
      programId: 's00000027288001',
      category: 'career',
      name: 'キャリアカンパニー',
      description:
        '未経験やスキル構築中からITエンジニアを目指せる伴走型支援。今どんなスキルが求められるかの相談にも使えます。',
      recommendedFor: 'C++学習中・未経験からIT開発職への一歩を相談したい方',
      badge: '未経験OK・伴走型',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BGNCK+H9LBM+5UK0+5YJRM',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www12.a8.net/0.gif?a8mat=4BGNCK+H9LBM+5UK0+5YJRM',
      textLinkAnchor: 'IT業界特化！未経験に徹底的に寄り添う伴走型転職支援サービス【キャリアカンパニー】',
      width: 0,
      height: 0,
    },
    {
      id: 'career-makers',
      programId: 's00000024757005',
      category: 'career',
      name: 'メーカーズジョブ',
      description:
        'C/C++設計力が直接評価されやすいメーカー・製造業・制御/組込みソフト開発の専門転職エージェントです。',
      recommendedFor: 'C++・制御・計測器・自動車/ロボティクス等メーカー開発志向の方',
      badge: 'メーカー・C++親和性高',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BACLI+DB9YR6+5B0Y+TRVYQ',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www10.a8.net/0.gif?a8mat=4BACLI+DB9YR6+5B0Y+TRVYQ',
      textLinkAnchor: 'メーカー・製造業に特化！経験豊富なコンサルが導く転職支援【メーカーズジョブ】',
      width: 0,
      height: 0,
    },
    {
      id: 'career-techgo',
      programId: 's00000024757003',
      category: 'career',
      name: 'TechGO（テックゴー）',
      description:
        'IT・ゲーム・SaaSなど開発経験を重視する求人を多数扱うハイクラス向けIT転職サポートです。',
      recommendedFor: '開発実務経験があり、設計力に見合う年収・環境を狙いたい方',
      badge: 'IT専門・年収UP',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BACLI+D8W8C2+5B0Y+I0D1U',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www15.a8.net/0.gif?a8mat=4BACLI+D8W8C2+5B0Y+I0D1U',
      textLinkAnchor: 'TechGO（テックゴー）ハイクラスに届くエンジニア転職',
      width: 0,
      height: 0,
    },
    {
      id: 'career-it-kyujin',
      programId: 's00000021505001',
      category: 'career',
      name: 'IT求人ナビ フリーランス',
      description:
        'C++/ゲーム/バックエンド等の高単価フリーランス案件が充実。独立後の単価相場チェックにも役立ちます。',
      recommendedFor: '開発経験を活かして業務委託・フリーランス参画を検討中の方',
      badge: '高単価IT案件',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BGAUX+EJXH4I+4LXM+626XU',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www16.a8.net/0.gif?a8mat=4BGAUX+EJXH4I+4LXM+626XU',
      textLinkAnchor: 'フリーランスエンジニアに安心保証と豊富な案件紹介',
      width: 0,
      height: 0,
    },
    {
      id: 'career-assign',
      programId: 's00000019900002',
      category: 'career',
      name: 'ASSIGN AGENT',
      description:
        '20〜30代の若手・中堅エンジニア向けに、価値観ベースの中長期キャリア戦略と厳選求人を提案します。',
      recommendedFor: '20〜30代で将来を見据えたキャリア設計から相談したい方',
      badge: '若手ハイエンド',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BGAV1+555TWY+49JS+C33KY',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www13.a8.net/0.gif?a8mat=4BGAV1+555TWY+49JS+C33KY',
      textLinkAnchor: '若手ハイエンド特化の転職エージェント【アサイン】',
      width: 0,
      height: 0,
    },
  ],
};

// 🖥️ ③ 開発PC・VPS・検証インフラ（旧旅行枠を開発環境枠へ刷新）
export const TRAVEL_BANNERS: BannerGroup = {
  category: 'travel',
  type: 'reward', // 後方互換
  badge: '開発PC・Linux検証サーバー',
  title: '手元のC++・CMake・Docker検証を快適にする開発環境ツール',
  subtitle: 'Windows/Linux両対応の検証用サブ機PCから、クロスコンパイルや本番配置に使えるVPSまで厳選しました。',
  mascotSpeaker: 'sensei',
  mascotComment:
    'Linux上のGCC/ClangビルドやUbuntu実機検証環境を手元に1つ用意すると、C++のビルドやASan検証が一気に捗るぞ！',
  banners: [
    {
      id: 'infra-pc-wrap',
      programId: 's00000022569001',
      category: 'travel',
      name: 'PC WRAP（保証付き中古PC）',
      description:
        '長期保証付きでプロ向け・開発向けの中古PCを豊富に取り扱う専門店。Linux検証機やサブ開発機の調達に最適。',
      recommendedFor: 'C++/CMake/Linux環境を手頃かつ長期保証付きで揃えたい方',
      badge: '開発サブ機に最適',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BIV7T+3U4L4I+4U56+5YRHE',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www17.a8.net/0.gif?a8mat=4BIV7T+3U4L4I+4U56+5YRHE',
      textLinkAnchor: '長期保証付きで常時400種4000台の中古PCを販売【PC WRAP】',
      width: 0,
      height: 0,
    },
    {
      id: 'infra-xserver-vps',
      programId: 's00000001642013',
      category: 'travel',
      name: 'XServer VPS',
      description:
        'UbuntuやAlmaLinuxを数分で立てられる仮想専用サーバー。C++バックエンドやDocker環境のリモート構築に最適。',
      recommendedFor: 'Linux上のg++/clang/CI検証をクラウド実機で試したい方',
      badge: 'Linux実機環境',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BIV7T+3F8R02+CO4+25FF82',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www17.a8.net/0.gif?a8mat=4BIV7T+3F8R02+CO4+25FF82',
      textLinkAnchor: 'VPSでいろいろ試すなら『XServer VPS』',
      width: 0,
      height: 0,
    },
    {
      id: 'infra-sakura-vps',
      programId: 's00000001717002',
      category: 'travel',
      name: 'さくらのVPS',
      description:
        '2週間無料お試しと月額698円〜のSSDプランで、UbuntuやAlmaLinuxでのg++/CMakeビルド検証環境を手軽に用意。',
      recommendedFor: '低コスト・短期お試しからLinux C++実機ビルドを試したい方',
      badge: '2週間無料・定番VPS',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BIV7T+3FU6LU+D8Y+C0QPE',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www19.a8.net/0.gif?a8mat=4BIV7T+3FU6LU+D8Y+C0QPE',
      textLinkAnchor: '選べるプランとOS！さくらのVPS',
      width: 0,
      height: 0,
    },
    {
      id: 'infra-minisforum',
      programId: 's00000026462001',
      category: 'travel',
      name: 'MINISFORUM（ミニPC専門店）',
      description:
        '省スペースでマルチコアCPUを搭載したミニPC。ローカルでの大容量C++20並列ビルドやDockerテスト機に最適。',
      recommendedFor: '手元に高速なC++ビルド用Linux/Windowsサブ機を置きたい方',
      badge: '高速ビルドミニPC',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BACLE+4WTRG2+5O6K+5YJRM',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www15.a8.net/0.gif?a8mat=4BACLE+4WTRG2+5O6K+5YJRM',
      textLinkAnchor: 'ミニPC専門店【Minisforum】',
      width: 0,
      height: 0,
    },
    {
      id: 'infra-onamae',
      programId: 's00000000018015',
      category: 'travel',
      name: 'お名前.com',
      description:
        '自作WebAPIやポートフォリオを独自ドメイン・HTTPSで公開したいときのドメイン取得サービス。',
      recommendedFor: '個人開発アプリや技術ブログを独自ドメインで公開したい方',
      badge: 'ドメイン取得',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BABTG+1SAU42+50+2HHG82',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www16.a8.net/0.gif?a8mat=4BABTG+1SAU42+50+2HHG82',
      textLinkAnchor: 'ドメイン取るならお名前.com',
      width: 0,
      height: 0,
    },
  ],
};

// 全ジャンルマップ
export const AFFILIATE_GROUPS: Record<AffiliateCategory, BannerGroup> = {
  school: SCHOOL_BANNERS,
  career: CAREER_BANNERS,
  travel: TRAVEL_BANNERS,
};

// 後方互換用エイリアス
export const BUSY_BANNERS = SCHOOL_BANNERS;
export const REWARD_BANNERS = TRAVEL_BANNERS;
