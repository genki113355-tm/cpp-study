import React, { useState } from 'react';
import {
  ExternalLink,
  ShoppingCart,
  GraduationCap,
  HelpCircle
} from 'lucide-react';
import {
  AFFILIATE_ITEMS,
  CPP_RECOMMENDED_PRODUCTS
} from '../../data/newsletterAndAffiliate';
import { AffiliateProductCard } from './AffiliateProductCard';

export const NewsletterSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'books' | 'services'>('books');

  return (
    <details className="mt-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/80 dark:bg-slate-900/50 px-4 py-3 shadow-2xs group">
      <summary className="cursor-pointer list-none select-none flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <HelpCircle className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
          <span className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 truncate">
            学習補助サポート ＆ 推奨 C++ 技術書・学習ツールを見る（PR）
          </span>
        </div>
        <span className="text-xs font-bold text-cyan-700 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-900/40 px-2.5 py-1 rounded-lg border border-cyan-200 dark:border-cyan-700 shrink-0">開く ▼</span>
      </summary>
    <section className="mt-4 pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-4">
      {/* セクションタイトル */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1 font-mono">
            <HelpCircle className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
            <span>Learning Support & Recommended Books</span>
          </div>
          <h3 className="text-lg font-black text-slate-900 dark:text-white font-mono">
            学習補助サポート ＆ 推奨C++技術書
          </h3>
        </div>

        {/* タブ切り替え */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl gap-1 shrink-0 self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('books')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'books'
                ? 'bg-white dark:bg-slate-700 text-cyan-800 dark:text-cyan-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <ShoppingCart className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
            <span>推奨書籍・テキスト</span>
          </button>
          <button
            onClick={() => setActiveTab('services')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'services'
                ? 'bg-white dark:bg-slate-700 text-cyan-800 dark:text-cyan-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
            <span>提携リンク・楽天市場</span>
          </button>
        </div>
      </div>

      {/* タブ 2: 推奨書籍 */}
      {activeTab === 'books' && (
        <div className="space-y-3 animate-fadeIn">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            紙の定番技術書は Amazon 商品直リンク、すぐ読める電子書籍は DMM ブックス（A8.net）、実機・学習環境は「提携リンク」タブと役割分担しています。（[PR]）
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CPP_RECOMMENDED_PRODUCTS.map((prod) => (
              <AffiliateProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      )}

      {/* タブ 3: 提携講座・楽天市場 */}
      {activeTab === 'services' && (
        <div className="space-y-3 animate-fadeIn">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            シロクマTechおすすめの公式提携リンクです。（※A8.net公式アフィリエイトリンク）
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {AFFILIATE_ITEMS.map((service) => (
              <div
                key={service.id}
                className="bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between shadow-xs hover:border-cyan-400 dark:hover:border-cyan-500 hover:shadow-md transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-mono font-bold tracking-wider px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">PARTNER</span>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-cyan-100 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-300 border border-cyan-300 dark:border-cyan-700">
                      {service.badge}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-cyan-400 transition-colors mb-1.5">
                    {service.name}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                    {service.description}
                  </p>
                  <div className="text-xs bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                    <span className="font-bold block text-xs text-slate-800 dark:text-slate-200 mb-0.5">推奨ポイント:</span>
                    {service.recommendPoint}
                  </div>
                </div>

                <div className="pt-4 mt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  {service.priceNote && (
                    <span className="text-xs font-mono font-bold text-rose-600 dark:text-rose-400">
                      {service.priceNote}
                    </span>
                  )}
                    <a
                      href={service.linkUrl}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      data-affiliate-slot="cpp-newsletter-services"
                      data-a8-program={service.programId || ''}
                      className="ml-auto inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold shadow-xs hover:shadow transition-all cursor-pointer font-mono text-right"
                    >
                      <span>{service.officialAnchorText || '公式サイトを見る'}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                </div>
                {service.trackingPixelUrl && (
                  <img
                    src={service.trackingPixelUrl}
                    width={1}
                    height={1}
                    alt=""
                    aria-hidden="true"
                    style={{ border: 0, position: 'absolute', width: 1, height: 1, opacity: 0, pointerEvents: 'none' }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
    </details>
  );
};
