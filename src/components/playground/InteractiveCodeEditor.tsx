import React, { useState, useRef, useMemo } from 'react';
import { Copy, Check, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';

interface InteractiveCodeEditorProps {
  value: string;
  onChange: (val: string) => void;
  onReset?: () => void;
  onTabComplete?: () => boolean | void;
  readOnly?: boolean;
  minHeight?: string;
  className?: string;
}

export const InteractiveCodeEditor: React.FC<InteractiveCodeEditorProps> = ({
  value,
  onChange,
  onReset,
  onTabComplete,
  readOnly = false,
  minHeight = '320px',
  className = '',
}) => {
  const [copied, setCopied] = useState<boolean>(false);
  const [fontSizePx, setFontSizePx] = useState<number>(14);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lineNumbersRef = useRef<HTMLDivElement>(null);

  const lines = useMemo(() => value.split('\n'), [value]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error('Failed to copy code', e);
    }
  };


  // Tabキー、Enterキーによるインテリジェントインデント処理
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (readOnly) return;
    const textarea = textareaRef.current;
    if (!textarea) return;

    const { selectionStart, selectionEnd } = textarea;

    // Tab キー: 1行補完機能がある場合は優先実行、なければ2文字スペース挿入
    if (e.key === 'Tab') {
      e.preventDefault();
      if (!e.shiftKey && onTabComplete) {
        const handled = onTabComplete();
        if (handled !== false) {
          return;
        }
      }

      if (e.shiftKey) {
        // Shift+Tab: 行頭の2スペース削除
        const lineStart = value.lastIndexOf('\n', selectionStart - 1) + 1;
        const currentLine = value.substring(lineStart, selectionStart);
        if (currentLine.startsWith('  ')) {
          const newValue = value.substring(0, lineStart) + value.substring(lineStart + 2);
          onChange(newValue);
          setTimeout(() => {
            textarea.selectionStart = textarea.selectionEnd = Math.max(lineStart, selectionStart - 2);
          }, 0);
        }
      } else {
        // 通常のTab: 2スペース挿入
        const newValue = value.substring(0, selectionStart) + '  ' + value.substring(selectionEnd);
        onChange(newValue);
        setTimeout(() => {
          textarea.selectionStart = textarea.selectionEnd = selectionStart + 2;
        }, 0);
      }
    }

    // Enter キー: 前の行のインデントを自動引き継ぎ
    if (e.key === 'Enter') {
      const lineStart = value.lastIndexOf('\n', selectionStart - 1) + 1;
      const currentLine = value.substring(lineStart, selectionStart);
      const match = currentLine.match(/^(\s*)/);
      let indent = match ? match[1] : '';

      // { で終わる行ならさらに2スペース追加
      if (currentLine.trim().endsWith('{')) {
        indent += '  ';
      }

      if (indent.length > 0) {
        e.preventDefault();
        const insertText = '\n' + indent;
        const newValue = value.substring(0, selectionStart) + insertText + value.substring(selectionEnd);
        onChange(newValue);
        setTimeout(() => {
          textarea.selectionStart = textarea.selectionEnd = selectionStart + insertText.length;
        }, 0);
      }
    }
  };

  const parsedMinHeight = parseInt(minHeight) || 320;
  const rowHeight = Math.round(fontSizePx * 1.6);
  const totalContentHeight = Math.max(lines.length + 2, 12) * rowHeight + 24;
  const containerHeight = Math.min(520, Math.max(parsedMinHeight, totalContentHeight));

  return (
    <div
      onClick={() => textareaRef.current?.focus()}
      className={`rounded-2xl border border-sky-200 dark:border-slate-800 focus-within:border-cyan-500 focus-within:ring-2 focus-within:ring-cyan-500/30 bg-white dark:bg-[#050811] overflow-hidden shadow-xl flex flex-col transition-all cursor-text ${className}`}
    >
      {/* エディタツールバー */}
      <div 
        onClick={(e) => e.stopPropagation()}
        className="flex items-center justify-between px-3 py-2 bg-sky-50/90 dark:bg-slate-900/90 border-b border-sky-100 dark:border-slate-800/80 text-xs font-mono text-slate-700 dark:text-slate-400 select-none cursor-default"
      >
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-cyan-100 text-cyan-900 border border-cyan-300 dark:bg-cyan-950/80 dark:text-cyan-400 dark:border-cyan-500/30 text-xs font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            C++ (C++23)
          </span>

          {!readOnly ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 dark:bg-emerald-950/80 dark:text-emerald-300 dark:border-emerald-500/40 text-xs font-bold">
              <span>直接入力・編集できます</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700 text-xs">
              <span>閲覧専用</span>
            </span>
          )}

          <span className="text-xs text-slate-500 hidden md:inline">
            {lines.length} 行 / {value.length} 文字
          </span>
        </div>

        <div className="flex items-center gap-1">
          {/* フォントサイズ調整 */}
          <button
            type="button"
            onClick={() => setFontSizePx((p) => Math.max(11, p - 1))}
            className="p-1.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 hover:bg-slate-200 dark:hover:text-slate-200 dark:hover:bg-slate-800 transition cursor-pointer"
            title="文字を小さく (A-)"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-xs text-slate-600 dark:text-slate-400 w-6 text-center">{fontSizePx}px</span>
          <button
            type="button"
            onClick={() => setFontSizePx((p) => Math.min(20, p + 1))}
            className="p-1.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 hover:bg-slate-200 dark:hover:text-slate-200 dark:hover:bg-slate-800 transition cursor-pointer"
            title="文字を大きく (A+)"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          <div className="w-px h-3.5 bg-slate-300 dark:bg-slate-800 mx-1" />

          {/* コピーボタン */}
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1 px-2 py-1 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 hover:bg-slate-200 dark:hover:text-white dark:hover:bg-slate-800 transition cursor-pointer"
            title="コードをコピー"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="text-xs">{copied ? 'コピー完了' : 'コピー'}</span>
          </button>

          {/* 初期化リセット */}
          {onReset && !readOnly && (
            <button
              type="button"
              onClick={onReset}
              className="flex items-center gap-1 px-2 py-1 rounded-lg text-slate-600 dark:text-slate-400 hover:text-amber-700 hover:bg-slate-200 dark:hover:text-amber-300 dark:hover:bg-slate-800 transition cursor-pointer"
              title="初期コードに戻す"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="text-xs hidden sm:inline">リセット</span>
            </button>
          )}
        </div>
      </div>

      {/* 入力促進の親切バー */}
      {!readOnly && (
        <div 
          onClick={() => textareaRef.current?.focus()}
          className="px-3 py-1.5 bg-cyan-50 dark:bg-cyan-950/40 border-b border-cyan-200 dark:border-cyan-500/20 text-cyan-900 dark:text-cyan-300 text-xs font-mono flex items-center justify-between gap-2 select-none cursor-text"
        >
          <span className="flex items-center gap-1.5">
            <span className="font-semibold">ここをクリックするとカーソルが入り、キーボードでコードを書き換えられます</span>
          </span>
          <span className="text-cyan-800 dark:text-cyan-300 text-xs hidden sm:inline">（Tabキーでインデント・Enter自動補完）</span>
        </div>
      )}

      {/* エディタ本体（行番号 ＋ テキストエリアの一体スクロールコンテナ） */}
      <div 
        className="relative flex overflow-auto bg-white dark:bg-[#040711]" 
        style={{ height: `${containerHeight}px` }}
      >
        {/* 行番号カラム（stickyで横スクロール時も左端固定） */}
        <div
          ref={lineNumbersRef}
          aria-hidden="true"
          onClick={() => textareaRef.current?.focus()}
          className="w-10 sm:w-12 pt-3 pb-6 pl-2 pr-2 text-right bg-slate-50 dark:bg-[#03060c] text-slate-500 dark:text-slate-600 select-none font-mono text-xs border-r border-slate-200 dark:border-slate-800/60 flex-shrink-0 cursor-text sticky left-0 z-10"
          style={{ fontSize: `${fontSizePx}px`, minHeight: `${totalContentHeight}px` }}
        >
          {lines.map((_, i) => (
            <div key={i} style={{ height: `${rowHeight}px`, lineHeight: `${rowHeight}px` }}>
              {i + 1}
            </div>
          ))}
        </div>

        {/* 編集テキストエリア */}
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          readOnly={readOnly}
          spellCheck={false}
          autoCapitalize="none"
          autoComplete="off"
          autoCorrect="off"
          rows={Math.max(12, lines.length + 2)}
          className="flex-1 min-w-[500px] w-full pt-3 pb-6 px-3.5 bg-transparent text-slate-900 dark:text-cyan-100 placeholder:text-slate-500 dark:placeholder:text-slate-400 font-mono resize-none outline-none whitespace-pre selection:bg-cyan-200 dark:selection:bg-cyan-600/40 selection:text-slate-900 dark:selection:text-white caret-cyan-600 dark:caret-cyan-400 focus:caret-cyan-700 dark:focus:caret-cyan-300 border-none leading-none"
          style={{ 
            fontSize: `${fontSizePx}px`, 
            lineHeight: `${rowHeight}px`,
            height: `${totalContentHeight}px`,
          }}
          placeholder="// ここに C++ コードを入力してください..."
        />
      </div>

      {/* フッター小ヒント */}
      <div 
        onClick={(e) => e.stopPropagation()}
        className="px-3 py-1.5 bg-slate-50 dark:bg-[#03060c] border-t border-slate-200 dark:border-slate-800/60 flex items-center justify-between text-xs font-mono text-slate-600 dark:text-slate-400 cursor-default"
      >
        <span className="hidden sm:inline">コードを修正したら、下の「▶ コードをテスト実行する」ボタンを押してください</span>
        <span className="ml-auto text-slate-600 dark:text-slate-400">GCC (gnu++2b / -O2 -Wall)</span>
      </div>
    </div>
  );
};
