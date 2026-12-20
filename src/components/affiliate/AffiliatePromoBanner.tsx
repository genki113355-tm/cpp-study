import React, { useState, useEffect } from 'react';
import {
  AFFILIATE_GROUPS,
  AffiliateCategory,
  A8BannerItem,
  BannerGroup,
} from '../../data/affiliateBanners';
import { GraduationCap, Briefcase, Monitor, Sparkles, X, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';

export interface AffiliatePromoBannerProps {
  category?: AffiliateCategory | 'all';
  type?: string; // 後方互換用 ('busy' | 'reward')
  defaultCategory?: AffiliateCategory;
  className?: string;
  limit?: number;
  showTabs?: boolean;
  defaultExpanded?: boolean;
}

export const AffiliatePromoBanner: React.FC<AffiliatePromoBannerProps> = ({
  category,
  type,
  defaultCategory,
  className = '',
  limit = 4,
  showTabs = true,
  defaultExpanded = true,
}) => {
  const resolveInitialCategory = (): AffiliateCategory => {
    if (defaultCategory) return defaultCategory;
    if (category && category !== 'all') return category;
    if (type === 'busy') return 'school';
    if (type === 'reward') return 'travel';
    return 'school';
  };

  const [activeTab, setActiveTab] = useState<AffiliateCategory>(resolveInitialCategory);
  const [isClosed, setIsClosed] = useState<boolean>(false);
  const [isBannerExpanded, setIsBannerExpanded] = useState<boolean>(defaultExpanded);
  const [showAllInTab, setShowAllInTab] = useState<Record<AffiliateCategory, boolean>>({
    school: false,
    career: false,
    travel: false,
  });

  const storageKey = 'promo_banner_closed_global_v2';

  useEffect(() => {
    try {
      if (sessionStorage.getItem(storageKey) === 'true') {
        setIsClosed(true);
      }
    } catch {}
  }, [storageKey]);

  const handleClose = () => {
    setIsClosed(true);
    try {
      sessionStorage.setItem(storageKey, 'true');
    } catch {}
  };

  const toggleShowAll = (cat: AffiliateCategory) => {
    setShowAllInTab((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  if (isClosed) {
    return null;
  }

  const currentGroup: BannerGroup = AFFILIATE_GROUPS[activeTab] || AFFILIATE_GROUPS.school;
  const isSchool = activeTab === 'school';
  const isCareer = activeTab === 'career';
  const isInfra = activeTab === 'travel';

  const isExpanded = showAllInTab[activeTab];
  const allBanners = currentGroup.banners;
  const displayedBanners: A8BannerItem[] = isExpanded ? allBanners : allBanners.slice(0, limit);
  const hasMore = allBanners.length > limit;

  const themeClasses = {
    school: {
      accentBorder: 'border-cyan-400/40 dark:border-cyan-500/30',
      badgeBg: 'bg-cyan-100 dark:bg-cyan-950/80 text-cyan-800 dark:text-cyan-300 border-cyan-300 dark:border-cyan-700/50',
      tabActive: 'bg-cyan-600 dark:bg-cyan-500 text-white shadow-md shadow-cyan-500/20 font-bold',
      speakerColor: 'text-cyan-700 dark:text-cyan-300',
      ctaBtn: 'bg-cyan-600 hover:bg-cyan-500 text-white',
    },
    career: {
      accentBorder: 'border-emerald-400/40 dark:border-emerald-500/30',
      badgeBg: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700/50',
      tabActive: 'bg-emerald-600 dark:bg-emerald-500 text-white shadow-md shadow-emerald-500/20 font-bold',
      speakerColor: 'text-emerald-700 dark:text-emerald-300',
      ctaBtn: 'bg-emerald-600 hover:bg-emerald-500 text-white',
    },
    travel: {
      accentBorder: 'border-amber-400/40 dark:border-amber-500/30',
      badgeBg: 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-700/50',
      tabActive: 'bg-amber-600 dark:bg-amber-500 text-white shadow-md shadow-amber-500/20 font-bold',
      speakerColor: 'text-amber-700 dark:text-amber-300',
      ctaBtn: 'bg-amber-600 hover:bg-amber-500 text-white',
    },
  }[activeTab];

  return (
    <aside
      aria-label="おすすめ開発リソース比較 [PR]"
      className={`my-6 rounded-2xl border bg-slate-50/95 dark:bg-gradient-to-b dark:from-[#0b1322]/95 dark:via-[#070c18]/95 dark:to-[#050811] p-4 sm:p-5 shadow-md dark:shadow-xl backdrop-blur-md relative overflow-hidden transition-all duration-300 ${themeClasses.accentBorder} ${className}`}
    >
      <div className={`relative z-10 space-y-3 ${isBannerExpanded ? 'pb-4 border-b border-slate-200 dark:border-slate-800/80' : ''}`}>
        <div className="flex items-center justify-between gap-2.5 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-mono font-bold tracking-wider text-slate-600 dark:text-slate-400 px-2.5 py-0.5 rounded-full bg-slate-200/80 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 shadow-sm">
              [PR] 用途別比較
            </span>
            <span className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-mono font-bold border transition-colors ${themeClasses.badgeBg}`}>
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{currentGroup.badge}</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsBannerExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold text-cyan-900 dark:text-cyan-300 bg-cyan-50 hover:bg-cyan-100 dark:bg-cyan-950/60 dark:hover:bg-cyan-900/70 border border-cyan-300 dark:border-cyan-500/40 transition cursor-pointer shadow-sm"
            >
              <span>{isBannerExpanded ? '折りたたむ' : `比較を見る (${allBanners.length}件)`}</span>
              {isBannerExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={handleClose}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-sans text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-300 bg-white/80 dark:bg-slate-900/90 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-800 transition cursor-pointer shadow-sm"
              title="このセクションを閉じる"
              aria-label="広告セクションを閉じる"
            >
              <X className="w-3.5 h-3.5" />
              <span className="text-xs hidden sm:inline">閉じる</span>
            </button>
          </div>
        </div>

        {isBannerExpanded && showTabs && (
          <div className="flex items-center gap-2 pt-1 flex-wrap">
            <button
              type="button"
              onClick={() => setActiveTab('school')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-sans transition-all cursor-pointer ${
                isSchool
                  ? themeClasses.tabActive
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>🎓 耳読・資格・学習 ({AFFILIATE_GROUPS.school.banners.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('career')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-sans transition-all cursor-pointer ${
                isCareer
                  ? themeClasses.tabActive
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Briefcase className="w-4 h-4 shrink-0" />
              <span>💼 C++・ITキャリア相談 ({AFFILIATE_GROUPS.career.banners.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('travel')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-sans transition-all cursor-pointer ${
                isInfra
                  ? themeClasses.tabActive
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Monitor className="w-4 h-4 shrink-0" />
              <span>🖥️ VPS・開発PC・検証環境 ({AFFILIATE_GROUPS.travel.banners.length})</span>
            </button>
          </div>
        )}

        <div>
          <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white font-sans tracking-tight">
            {currentGroup.title}
          </h3>
          {isBannerExpanded && (
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed mt-0.5">
              {currentGroup.subtitle}
            </p>
          )}
        </div>
      </div>

      {isBannerExpanded && (
        <div className="relative z-10 pt-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {displayedBanners.map((item) => {
              const targetHref = item.textLinkUrl || item.linkUrl;
              const targetPixel = item.textTrackingPixelUrl || item.trackingPixelUrl;
              const anchorText = item.textLinkAnchor || item.name;
              return (
                <div
                  key={item.id}
                  className="relative flex flex-col justify-between rounded-2xl bg-white dark:bg-[#090e1a] p-4 border border-slate-200 dark:border-slate-800 hover:border-cyan-400 dark:hover:border-cyan-500 transition-all shadow-sm gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-black text-sm text-slate-900 dark:text-white truncate">{item.name}</span>
                      {item.badge && (
                        <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shrink-0">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{item.description}</p>
                    {item.recommendedFor && (
                      <div className="text-xs bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700/80 rounded-xl p-2.5 text-slate-700 dark:text-slate-300">
                        <strong className="text-slate-900 dark:text-white">向いている人：</strong>
                        {item.recommendedFor}
                      </div>
                    )}
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0">[PR]</span>
                    <a
                      href={targetHref}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      data-affiliate-slot={`cpp-promo-${activeTab}`}
                      data-a8-program={item.programId || ''}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors text-right ${themeClasses.ctaBtn}`}
                    >
                      <span>{anchorText}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                    {targetPixel && (
                      <img
                        src={targetPixel}
                        width={1}
                        height={1}
                        alt=""
                        style={{ border: 0, position: 'absolute', opacity: 0, pointerEvents: 'none' }}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {hasMore && (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => toggleShowAll(activeTab)}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-sans font-bold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 shadow-sm transition cursor-pointer"
              >
                {isExpanded ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    <span>折りたたむ</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" />
                    <span>他の候補も見る（残り {allBanners.length - limit} 件）</span>
                  </>
                )}
              </button>
            </div>
          )}

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800/60 flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
            <span>掲載リンクは A8.net 提携プログラム（公式テキストリンク採用）です</span>
            <button
              type="button"
              onClick={handleClose}
              className="inline-flex items-center gap-1 text-slate-500 hover:text-rose-500 dark:text-slate-400 dark:hover:text-rose-300 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>閉じる</span>
            </button>
          </div>
        </div>
      )}
    </aside>
  );
};
