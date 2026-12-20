export interface AffiliateItem {
  id: string;
  category: 'busy' | 'reward';
  badge: string;
  emoji: string;
  title: string;
  subtitle: string;
  description: string;
  points: string[];
  buttonText: string;
  linkUrl: string;
  pixelUrl?: string;
  programId?: string;
  isExternal: boolean;
}

export const AFFILIATE_DATA: {
  busy: AffiliateItem[];
  reward: AffiliateItem[];
} = {
  busy: [
    {
      id: 'cpp-audible-item',
      category: 'busy',
      badge: '30日間無料体験',
      emoji: '🎧',
      title: 'Amazon Audible（耳学習インプット）',
      subtitle: '通勤・作業中のスキマ時間に設計思想やIT教養書を耳から聴ける',
      description:
        'コードを離れる時間を有効活用し、ソフトウェア設計論や思考法をハンズフリーで復習できます。無料期間内の解約も簡単です。',
      points: [
        '30日間の無料体験からスタート可能',
        '倍速再生で技術・ビジネス書を効率よくインプット',
        'オフライン保存対応で通信量も節約',
      ],
      buttonText: 'Audibleプレミアムプラン 30日間無料体験',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BGAV1+584ZXU+5TB0+5Z6WY',
      pixelUrl: 'https://www12.a8.net/0.gif?a8mat=4BGAV1+584ZXU+5TB0+5Z6WY',
      programId: 's00000027126001',
      isExternal: true,
    },
    {
      id: 'cpp-onsuku-item',
      category: 'busy',
      badge: '定額資格学習',
      emoji: '📘',
      title: 'オンスク.JP（資格動画ウケホーダイ）',
      subtitle: '1日10分のスマホ動画で情報・IT資格を並列対策',
      description:
        '月額定額で様々な資格対策の講義と問題演習が可能。C++学習と合わせて情報系の資格基盤を固めたいときに役立ちます。',
      points: [
        'スマホ＆PC両対応でスキマ時間学習に最適',
        'IT・ビジネス系など幅広い講座が定額受け放題',
        '進捗管理と問題演習で苦手箇所を反復',
      ],
      buttonText: '様々な資格学習が1078円でウケホーダイ！【オンスク.JP】',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BADDJ+5K1O1E+408S+5YJRM',
      pixelUrl: 'https://www13.a8.net/0.gif?a8mat=4BADDJ+5K1O1E+408S+5YJRM',
      programId: 's00000018694001',
      isExternal: true,
    },
  ],
  reward: [
    {
      id: 'cpp-pcwrap-item',
      category: 'reward',
      badge: '開発環境整備',
      emoji: '💻',
      title: 'PC WRAP（長期保証付き中古ワークステーション・PC）',
      subtitle: 'Linux検証・ビルド専用サブ機をお得に用意',
      description:
        'C++/CMake/Linux環境を気軽に試せるサブPCやデスクトップ開発機を、長期保証付きの手頃な価格で導入できます。',
      points: [
        '長期保証付きで安心の中古PC専門ラインナップ',
        'Ubuntu / Windows 開発テスト機のコストを圧縮',
        '法人・エンジニア利用でも定番のメモリ増設ベース',
      ],
      buttonText: '長期保証付きで常時400種4000台の中古PCを販売【PC WRAP】',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BIV7T+3U4L4I+4U56+5YRHE',
      pixelUrl: 'https://www17.a8.net/0.gif?a8mat=4BIV7T+3U4L4I+4U56+5YRHE',
      programId: 's00000022569001',
      isExternal: true,
    },
    {
      id: 'cpp-vps-item',
      category: 'reward',
      badge: 'Linux実機環境',
      emoji: 'VPS',
      title: 'XServer VPS（仮想専用Linuxサーバー）',
      subtitle: 'ブラウザの外で本格的なg++/clang・Docker・CI環境を構築',
      description:
        '手元のPCを汚さず数分でUbuntu/AlmaLinux環境を立ち上げ、サーバーサイドC++やネットワークソケット実装を実験できます。',
      points: [
        'OSイメージを選んで即起動・SSHアクセス可能',
        'コンテナや並列ビルド環境の検証にも十分',
        '国内シェアNo.1クラスの高い稼働安定性',
      ],
      buttonText: 'VPSでいろいろ試すなら『XServer VPS』',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BIV7T+3F8R02+CO4+25FF82',
      pixelUrl: 'https://www11.a8.net/0.gif?a8mat=4BIV7T+3F8R02+CO4+25FF82',
      programId: 's00000001642013',
      isExternal: true,
    },
  ],
};
