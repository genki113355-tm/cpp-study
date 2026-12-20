import React, { useState } from 'react';
import { ParadigmComparison } from '../../types/curriculum';
import { CheckCircle2, XCircle, Lightbulb, Copy, Check, AlertTriangle } from 'lucide-react';

interface ParadigmComparisonViewProps {
  data: ParadigmComparison;
}

export const ParadigmComparisonView: React.FC<ParadigmComparisonViewProps> = ({ data }) => {
  const [copiedC, setCopiedC] = useState<boolean>(false);
  const [copiedCpp, setCopiedCpp] = useState<boolean>(false);

  const handleCopy = async (code: string, isCpp: boolean) => {
    try {
      await navigator.clipboard.writeText(code);
      if (isCpp) {
        setCopiedCpp(true);
        setTimeout(() => setCopiedCpp(false), 2000);
      } else {
        setCopiedC(true);
        setTimeout(() => setCopiedC(false), 2000);
      }
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  return (
    <div className="rounded-2xl border border-sky-100 dark:border-slate-800 bg-white/95 dark:bg-[#0a0f1d] shadow-xl p-5 my-6">
      {/* タイトルバー */}
      <div className="flex items-center justify-between border-b border-sky-100 dark:border-slate-800 pb-3 mb-5 flex-wrap gap-2">
        <h3 className="text-base sm:text-lg font-mono font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
          <span className="w-3 h-3 rounded-full bg-cyan-500 dark:bg-cyan-400" />
          <span>{data.title}</span>
        </h3>
        <span className="text-xs sm:text-sm font-mono px-3 py-1 rounded-lg bg-sky-50 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-sky-200 dark:border-slate-700 font-semibold">
          C言語 vs C++ 設計パラダイム対比
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 左側：C言語のアプローチ（アンチパターン） */}
        <div className="min-w-0 max-w-full p-5 sm:p-6 rounded-2xl bg-rose-50/40 dark:bg-slate-950/85 border-2 border-rose-300 dark:border-rose-500/40 flex flex-col justify-between shadow-lg shadow-rose-950/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-1 rounded-lg bg-rose-100 border border-rose-300 text-rose-900 dark:bg-rose-950 dark:border-rose-700 dark:text-rose-300 text-xs sm:text-sm font-bold font-mono">C言語</span>
                <span className="px-2 py-0.5 rounded-full bg-rose-100/90 text-rose-900 border border-rose-300 dark:bg-rose-950/90 dark:text-rose-300 dark:border-rose-500/60 text-xs font-bold font-mono flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3 text-rose-600 dark:text-rose-400" />
                  <span>実務コピペ厳禁</span>
                </span>
                <span className="text-sm sm:text-base font-mono font-bold text-rose-900 dark:text-rose-200">{data.cApproach.title}</span>
              </div>
              <button
                onClick={() => handleCopy(data.cApproach.code, false)}
                className="flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-900 border border-rose-300 dark:bg-rose-950/50 dark:hover:bg-rose-900/60 dark:text-rose-200 dark:border-rose-700/60 transition font-mono active:scale-95 cursor-pointer shadow-sm"
                title="C言語アンチパターンコードをコピー"
              >
                {copiedC ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                    <span className="text-amber-700 dark:text-amber-300 font-bold">⚠️ 転用非推奨</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                    <span>コードをコピー</span>
                  </>
                )}
              </button>
            </div>

            {/* アンチパターン警告バナー */}
            <div className="px-3.5 py-2 rounded-xl bg-rose-100/80 border border-rose-300 dark:bg-rose-950/80 dark:border-rose-500/50 text-rose-950 dark:text-rose-200 text-xs font-sans flex items-center gap-2.5 my-2 shadow-sm">
              <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 flex-shrink-0" />
              <span><strong>【学習用アンチパターン】</strong> 設計の破綻を体感するための教材用コードです。現場の実務コードへのコピペ転用は避けてください。</span>
            </div>

            {/* コードブロック */}
            <div className="relative group my-3 min-w-0 max-w-full">
              <pre className="w-full max-w-full p-4 rounded-xl bg-white dark:bg-slate-900/90 text-sm sm:text-base font-mono text-slate-900 dark:text-rose-100 overflow-x-auto border border-rose-200 dark:border-rose-900/50 leading-relaxed shadow-sm">
                <code>{data.cApproach.code}</code>
              </pre>
            </div>

            {/* 課題・破綻点 */}
            <div className="space-y-2.5 mt-5">
              <span className="text-sm sm:text-base font-mono font-bold text-rose-800 dark:text-rose-300 block">⚠️ 現場で起きる破綻：</span>
              {data.cApproach.drawbacks.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
                  <XCircle className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 右側：C++のアプローチ（推奨設計） */}
        <div className="min-w-0 max-w-full p-5 sm:p-6 rounded-2xl bg-cyan-50/40 dark:bg-slate-950/85 border-2 border-cyan-300 dark:border-cyan-500/50 flex flex-col justify-between shadow-lg shadow-cyan-950/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-1 rounded-lg bg-cyan-100 border border-cyan-300 text-cyan-900 dark:bg-cyan-950 dark:border-cyan-700 dark:text-cyan-300 text-xs sm:text-sm font-bold font-mono">C++</span>
                <span className="px-2 py-0.5 rounded-full bg-cyan-100/90 text-cyan-900 border border-cyan-300 dark:bg-cyan-950/90 dark:text-cyan-300 dark:border-cyan-500/60 text-xs font-bold font-mono flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-cyan-600 dark:text-cyan-400" />
                  <span>推奨モダン設計</span>
                </span>
                <span className="text-sm sm:text-base font-mono font-bold text-cyan-900 dark:text-cyan-200">{data.cppApproach.title}</span>
              </div>
              <button
                onClick={() => handleCopy(data.cppApproach.code, true)}
                className="flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-lg bg-cyan-100 hover:bg-cyan-200 text-cyan-900 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-cyan-300 hover:text-cyan-950 dark:hover:text-white border border-cyan-300 dark:border-cyan-500/40 transition font-mono active:scale-95 shadow-sm cursor-pointer"
                title="C++推奨設計コードをコピー"
              >
                {copiedCpp ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold">コピー完了</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                    <span>コードをコピー</span>
                  </>
                )}
              </button>
            </div>

            {/* 推奨設計バナー */}
            <div className="px-3.5 py-2 rounded-xl bg-cyan-100/80 border border-cyan-300 dark:bg-cyan-950/80 dark:border-cyan-500/50 text-cyan-950 dark:text-cyan-200 text-xs font-sans flex items-center gap-2.5 my-2 shadow-sm">
              <CheckCircle2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400 flex-shrink-0" />
              <span><strong>【推奨設計】</strong> カプセル化とRAII（Resource Acquisition Is Initialization）により、安全かつ拡張性を高めた実務レベルの設計です。</span>
            </div>

            {/* コードブロック */}
            <div className="relative group my-3 min-w-0 max-w-full">
              <pre className="w-full max-w-full p-4 rounded-xl bg-white dark:bg-slate-900/90 text-sm sm:text-base font-mono text-slate-900 dark:text-cyan-200 overflow-x-auto border border-cyan-200 dark:border-cyan-500/35 leading-relaxed shadow-sm">
                <code>{data.cppApproach.code}</code>
              </pre>
            </div>

            {/* メリット */}
            <div className="space-y-2.5 mt-5">
              <span className="text-sm sm:text-base font-mono font-bold text-cyan-800 dark:text-cyan-300 block">✨ オブジェクト指向の恩恵：</span>
              {data.cppApproach.benefits.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed font-sans">
                  <CheckCircle2 className="w-5 h-5 text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* パラダイムシフトの真意（設計意図） */}
      <div className="mt-6 p-6 rounded-2xl bg-gradient-to-r from-sky-50 via-white to-blue-50 dark:from-cyan-950/40 dark:via-slate-900/60 dark:to-slate-950 border border-sky-200 dark:border-cyan-500/30 text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed flex items-start gap-4 shadow-sm">
        <Lightbulb className="w-6 h-6 text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-0.5" />
        <div>
          <strong className="text-cyan-900 dark:text-cyan-300 font-mono text-base sm:text-lg block mb-1.5">
            【シロクマ先生の設計意図：なぜこのパラダイムシフトが必要なのか】
          </strong>
          <p className="leading-relaxed font-sans text-slate-700 dark:text-slate-300">{data.paradigmShiftNotes}</p>
        </div>
      </div>
    </div>
  );
};
