import React from 'react';
import { X, Folder, Terminal, Check, Copy, Download } from 'lucide-react';

interface SourceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SourceModal: React.FC<SourceModalProps> = ({ isOpen, onClose }) => {
  const [copiedCmd, setCopiedCmd] = React.useState<boolean>(false);

  if (!isOpen) return null;

  const downloadHref =
    typeof window !== 'undefined' && window.location.pathname.startsWith('/cpp')
      ? '/cpp/downloads/cpp-projects.zip'
      : '/downloads/cpp-projects.zip';

  const buildCmd = `cd cpp-projects/chapter5
g++ -std=c++17 main.cpp Game.cpp Player.cpp Item.cpp BitDrone.cpp Bullet.cpp Particle.cpp -o invader_ch5.exe
./invader_ch5.exe`;

  const handleCopyCmd = () => {
    navigator.clipboard.writeText(buildCmd);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl rounded-2xl bg-white dark:bg-[#0c121e] border border-sky-200 dark:border-slate-700 shadow-2xl p-6 overflow-hidden max-h-[90vh] overflow-y-auto scrollbar-thin">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 text-cyan-700 dark:text-cyan-400 mb-3">
          <Terminal className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
          <h2 className="text-xl font-bold font-mono text-slate-900 dark:text-white">ローカル実行用 C++ プロジェクト一式</h2>
        </div>

        <p className="text-sm text-slate-700 dark:text-slate-300 mb-4 leading-relaxed font-sans">
          本教材のC++コードは、実際のコンパイルおよびローカル実行が可能なソースコード一式として配布しています。以下のボタンからZIPファイルをダウンロードしてご自由にお使いいただけます。
        </p>

        {/* ダウンロードCTAカード */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-sky-50 via-cyan-50/70 to-white dark:from-cyan-950/70 dark:via-slate-900 dark:to-blue-950/70 border border-sky-300 dark:border-cyan-500/40 mb-5 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center justify-center sm:justify-start gap-2 flex-wrap">
              <span className="text-base">📦</span>
              <span>全7章のC++実機ソースコード一式</span>
              <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-900 border border-cyan-300 dark:bg-cyan-950 dark:text-cyan-300 dark:border-cyan-500/30">
                ZIP形式 (約55KB)
              </span>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300">
              chapter1〜chapter7 の CMakeLists.txt・ヘッダー・実装・Windows コンソール用起動バッチ（&lt;windows.h&gt; / run.bat）を収録。C++11〜20 単体サンプルは各章テキスト内に掲載しています。
            </p>
          </div>
          <a
            href={downloadHref}
            download="cpp-projects.zip"
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-950 font-bold font-mono text-sm transition shadow-lg shadow-cyan-500/30 active:scale-95 flex items-center justify-center gap-2 flex-shrink-0"
          >
            <Download className="w-4 h-4 text-slate-950" />
            <span>ZIPをダウンロード</span>
          </a>
        </div>

        {/* ファイルツリー */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-sm text-slate-800 dark:text-slate-200 space-y-2 mb-5">
          <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-300 font-bold">
            <Folder className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span>cpp-projects/</span>
          </div>
          <div className="pl-5 space-y-1.5">
            <div className="text-amber-700 dark:text-amber-300 font-semibold flex items-center gap-2">
              <Folder className="w-4 h-4" />
              <span>chapter1/ (スパゲティ版: main.cpp, CMakeLists.txt, run.bat)</span>
            </div>
            <div className="text-blue-700 dark:text-blue-300 font-semibold flex items-center gap-2">
              <Folder className="w-4 h-4" />
              <span>chapter2/ (クラス分割版: Player, Invader, Bullet, main, run.bat)</span>
            </div>
            <div className="text-emerald-700 dark:text-emerald-300 font-semibold flex items-center gap-2">
              <Folder className="w-4 h-4" />
              <span>chapter3/ (動的生成 &amp; パーティクル版: Particle, Game, etc.)</span>
            </div>
            <div className="text-purple-700 dark:text-purple-300 font-semibold flex items-center gap-2">
              <Folder className="w-4 h-4" />
              <span>chapter4/ (継承 &amp; ポリモーフィズム版: Enemy, Normal, Shield, Ufo, etc.)</span>
            </div>
            <div className="text-cyan-700 dark:text-cyan-300 font-semibold flex items-center gap-2">
              <Folder className="w-4 h-4" />
              <span>chapter5/ (スマートポインタ &amp; RAII版: Item, BitDrone, Player, Game, etc.)</span>
            </div>
            <div className="text-amber-700 dark:text-amber-400 font-semibold flex items-center gap-2">
              <Folder className="w-4 h-4" />
              <span>chapter6/ (デザインパターン版: State, Observer, Achievement, Game, etc.)</span>
            </div>
            <div className="text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-2">
              <Folder className="w-4 h-4" />
              <span>chapter7/ (モダンECS完結版: Entity, Components, Systems, Game, etc.)</span>
            </div>
          </div>
        </div>

        {/* ワンクリックコンパイルコマンド */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs sm:text-sm font-mono text-slate-600 dark:text-slate-400">
            <span>第5章（スマートポインタ＆RAII版）のワンライナーコンパイルコマンド:</span>
            <button
              onClick={handleCopyCmd}
              className="flex items-center gap-1.5 text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 font-sans font-medium"
            >
              {copiedCmd ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-600 dark:text-slate-400" />}
              <span>{copiedCmd ? 'コピー完了' : 'コピー'}</span>
            </button>
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-slate-950 border border-emerald-200 dark:border-slate-800 text-xs sm:text-sm font-mono text-emerald-900 dark:text-emerald-400 whitespace-pre overflow-x-auto">
            {buildCmd}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <a
            href={downloadHref}
            download="cpp-projects.zip"
            className="inline-flex items-center gap-2 text-cyan-700 hover:text-cyan-800 dark:text-cyan-400 dark:hover:text-cyan-300 text-xs sm:text-sm font-mono font-bold transition"
          >
            <Download className="w-4 h-4" />
            <span>cpp-projects.zip を直接ダウンロード</span>
          </a>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-sm font-mono font-bold transition ml-auto border border-slate-300 dark:border-slate-700 shadow-sm cursor-pointer"
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
};
