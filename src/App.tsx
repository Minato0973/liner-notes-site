import {useCallback, useEffect, useMemo, useState} from 'react';
import {ArrowUpRight, Bookmark, Check, Link2, Search, X} from 'lucide-react';
import {
  ARTISTS,
  ArtistDossier,
  CREW_NETWORKS,
  MovementId,
  TIMELINE_MILESTONES,
} from './data/artists';
import {Header} from './components/Header';
import {ResilientImage} from './components/ResilientImage';
import {ArtistPage} from './components/ArtistPage';
import {SavedDrawer} from './components/SavedDrawer';
import {updatePageSeo} from './utils/seo';

const SAVED_STORAGE_KEY = 'liner_notes_saved_dossiers_v1';
const CUSTOM_IMAGES_STORAGE_KEY = 'liner_notes_custom_images_v1';

const MOVEMENT_FILTERS: {id: MovementId; label: string}[] = [
  {id: 'all', label: 'すべて'},
  {id: 'emo-dark', label: 'ダーク・エモ系'},
  {id: 'rage-raw', label: '音割れ・狂騒系'},
  {id: 'chill-psyche', label: 'チル・サイケ系'},
];

function resolveArtistFromLocation(): ArtistDossier | null {
  try {
    const pathname = window.location.pathname.replace(/\/+$/, '');
    const match = pathname.match(/^\/artists\/([^/]+)$/);
    if (match) {
      const found = ARTISTS.find((a) => a.id === decodeURIComponent(match[1]));
      if (found) return found;
    }

    const params = new URLSearchParams(window.location.search);
    const queryId = params.get('artist');
    if (queryId) {
      const found = ARTISTS.find((a) => a.id === queryId);
      if (found) return found;
    }
  } catch {
    // Ignore URL parsing errors
  }
  return null;
}

export default function App() {
  const [activeMovement, setActiveMovement] = useState<MovementId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArtist, setSelectedArtist] = useState<ArtistDossier | null>(() =>
    resolveArtistFromLocation(),
  );
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);
  const [siteCopied, setSiteCopied] = useState(false);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((item): item is string => typeof item === 'string')
        : [];
    } catch {
      return [];
    }
  });

  const [customImages, setCustomImages] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem(CUSTOM_IMAGES_STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  // Normalize legacy ?artist=... query links to clean /artists/:id path on mount
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const queryId = params.get('artist');
      if (queryId && selectedArtist) {
        window.history.replaceState({}, '', `/artists/${encodeURIComponent(selectedArtist.id)}`);
      }
    } catch {
      // Ignore history restrictions
    }
  }, [selectedArtist]);

  // Browser back / forward button support
  useEffect(() => {
    const handlePopState = () => {
      setSelectedArtist(resolveArtistFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Dynamic SEO meta tags & Schema.org JSON-LD per route
  useEffect(() => {
    const origin = window.location.origin;

    if (selectedArtist) {
      const canonicalUrl = `${origin}/artists/${encodeURIComponent(selectedArtist.id)}`;
      const title = `${selectedArtist.name}の生涯・音楽の特徴・代表曲【和訳付き】 | LINER NOTES`;
      const description = `${selectedArtist.name}（${selectedArtist.activeYears}）の生い立ちや心の闇、${selectedArtist.styleLabel}の特徴、代表曲の背景と歌詞和訳を詳しく解説。`;

      updatePageSeo({
        title,
        description,
        canonicalUrl,
        imageUrl: selectedArtist.imageUrl,
        type: 'article',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: `${selectedArtist.name} — 生涯と音楽の特徴`,
          description,
          mainEntityOfPage: canonicalUrl,
          image: `${origin}${selectedArtist.imageUrl}`,
          about: {
            '@type': 'MusicGroup',
            name: selectedArtist.name,
            genre: selectedArtist.styleLabel,
          },
          publisher: {
            '@type': 'Organization',
            name: 'LINER NOTES',
          },
        },
      });
    } else {
      const canonicalUrl = `${origin}/`;
      const title =
        'LINER NOTES — 海外ラッパーの生涯と音楽の解説（XXXTENTACION・Lil Peep他）';
      const description =
        'XXXTENTACION、Lil Peep、Juice WRLD、$uicideboy$ら12人の海外ラッパーの生涯・心の闇・音楽の特徴・代表曲の歌詞和訳をまとめた解説サイト。';

      updatePageSeo({
        title,
        description,
        canonicalUrl,
        imageUrl: ARTISTS[0].imageUrl,
        type: 'website',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'LINER NOTES',
          url: canonicalUrl,
          description,
          hasPart: ARTISTS.map((artist) => ({
            '@type': 'Article',
            name: `${artist.name} — 生涯と音楽の特徴`,
            url: `${origin}/artists/${encodeURIComponent(artist.id)}`,
          })),
        },
      });
    }
  }, [selectedArtist]);

  const navigateToArtist = useCallback((artist: ArtistDossier) => {
    const nextPath = `/artists/${encodeURIComponent(artist.id)}`;
    if (window.location.pathname !== nextPath) {
      window.history.pushState({artistId: artist.id}, '', nextPath);
    }
    setSelectedArtist(artist);
    window.scrollTo({top: 0, behavior: 'auto'});
  }, []);

  const navigateHome = useCallback((sectionId?: 'archive' | 'crews' | 'timeline') => {
    const targetUrl = sectionId ? `/#${sectionId}` : '/';
    if (window.location.pathname !== '/' || window.location.hash !== (sectionId ? `#${sectionId}` : '')) {
      window.history.pushState({}, '', targetUrl);
    }
    setSelectedArtist(null);

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({behavior: 'smooth'});
        }
      }, 40);
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }, []);

  const handleSetCustomImage = (artistId: string, dataUrl: string | null) => {
    setCustomImages((prev) => {
      const next = {...prev};
      if (dataUrl === null) {
        delete next[artistId];
      } else {
        next[artistId] = dataUrl;
      }
      try {
        localStorage.setItem(CUSTOM_IMAGES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore quota exceeded cleanly
      }
      return next;
    });
  };

  const toggleSaveArtist = (artistId: string) => {
    setSavedIds((prev) =>
      prev.includes(artistId)
        ? prev.filter((id) => id !== artistId)
        : [...prev, artistId],
    );
  };

  const savedArtists = useMemo(
    () => ARTISTS.filter((artist) => savedIds.includes(artist.id)),
    [savedIds],
  );

  const filteredArtists = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return ARTISTS.filter((artist) => {
      const movementOk =
        activeMovement === 'all' || artist.movement === activeMovement;
      if (!movementOk) return false;
      if (!query) return true;

      const searchableText = [
        artist.name,
        artist.origin,
        artist.styleLabel,
        artist.crew,
        artist.tagline,
        artist.cardSummary,
        artist.essentialAlbum.title,
        ...artist.essentialTracks.map((t) => `${t.title} ${t.album}`),
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [activeMovement, searchQuery]);

  const leadArtist = ARTISTS[0];

  const handleOpenById = (artistId: string) => {
    const found = ARTISTS.find((a) => a.id === artistId);
    if (found) navigateToArtist(found);
  };

  const baseSiteUrl = `${window.location.origin}/`;
  const siteShareText =
    'LINER NOTES — XXXTENTACION、Lil Peep、Juice WRLDら海外ラッパーの生涯と音楽の解説';
  const siteXShareHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    siteShareText,
  )}&url=${encodeURIComponent(baseSiteUrl)}`;
  const siteLineShareHref = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(
    baseSiteUrl,
  )}&text=${encodeURIComponent(siteShareText)}`;

  const handleCopySiteUrl = async () => {
    try {
      await navigator.clipboard.writeText(baseSiteUrl);
      setSiteCopied(true);
      window.setTimeout(() => setSiteCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#09090B] text-[#F4F2ED] flex flex-col">
      <Header
        savedCount={savedIds.length}
        onOpenSaved={() => setIsSavedDrawerOpen(true)}
        onOpenLeadDossier={() => navigateToArtist(leadArtist)}
        onNavigateHome={() => navigateHome()}
        onNavigateSection={(sectionId) => navigateHome(sectionId)}
      />

      <main className="flex-1">
        {selectedArtist ? (
          <ArtistPage
            artist={selectedArtist}
            customImageUrl={customImages[selectedArtist.id]}
            onSetCustomImage={handleSetCustomImage}
            isSaved={savedIds.includes(selectedArtist.id)}
            onToggleSave={toggleSaveArtist}
            onBackHome={() => navigateHome()}
            onNavigateArchive={() => navigateHome('archive')}
            onSelectArtist={navigateToArtist}
            allArtists={ARTISTS}
          />
        ) : (
          <>
            {/* Minimal Cool Hero */}
            <section className="border-b border-[#27272A]">
              <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-14 md:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
                  <div className="lg:col-span-6 flex flex-col justify-between gap-8">
                    <div>
                      <p className="text-xs font-mono-catalog tracking-wider text-[#A1A1AA] mb-5">
                        SOUNDCLOUD · EMO RAP · RAGE
                      </p>
                      <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-[#F4F2ED] leading-[1.15] editorial-balance">
                        痛みと孤独を、音に変えた世代。
                      </h1>
                      <p className="mt-6 text-base text-[#D4D4D8] leading-[1.85] max-w-lg">
                        XXXTENTACION、Lil Peep、Juice WRLD、$uicideboy$、Bonesら、心の闇や葛藤を隠さず歌い、現代の音楽を塗り替えた12人の生涯と代表曲。
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <a
                        href={`/artists/${leadArtist.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToArtist(leadArtist);
                        }}
                        className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] bg-[#F4F2ED] text-[#09090B] text-sm font-medium hover:bg-[#E11D48] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                      >
                        <span>XXXTENTACIONを読む</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                      <a
                        href="#archive"
                        className="inline-flex items-center px-5 py-3 min-h-[44px] border border-[#27272A] text-sm text-[#D4D4D8] hover:border-[#F4F2ED] hover:text-[#F4F2ED] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                      >
                        全{ARTISTS.length}名を見る
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <a
                      href={`/artists/${leadArtist.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToArtist(leadArtist);
                      }}
                      className="group relative block w-full h-full min-h-[260px] sm:min-h-[340px] overflow-hidden border border-[#27272A] bg-[#121215] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                    >
                      <ResilientImage
                        src={customImages[leadArtist.id] || leadArtist.imageUrl}
                        alt={`${leadArtist.name}の写真`}
                        fallbackTitle={leadArtist.name}
                        fallbackSubtitle={leadArtist.styleLabel}
                        className="w-full h-full lg:h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                      <div className="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between gap-4">
                        <div>
                          <p className="text-xs font-mono-catalog text-[#D4D4D8]">
                            {leadArtist.activeYears}
                          </p>
                          <p className="font-display text-3xl text-[#F4F2ED] mt-1">
                            {leadArtist.name}
                          </p>
                        </div>
                        <span className="text-xs text-[#F4F2ED] border-b border-[#E11D48] pb-0.5 whitespace-nowrap shrink-0">
                          解説を読む
                        </span>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* Clean Artist Grid */}
            <section id="archive" className="border-b border-[#27272A]">
              <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-20">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                  <div>
                    <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#F4F2ED] tracking-tight">
                      アーティスト一覧（{ARTISTS.length}）
                    </h2>
                    <p className="mt-2 text-sm text-[#A1A1AA]">
                      幼少期から現在までの詳しい生涯、心の闇、歌詞和訳、YouTube・Spotifyリンクを収録。
                    </p>
                  </div>
                </div>

                {/* Clean Filter & Search */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-10 border-b border-[#27272A]">
                  <div
                    role="tablist"
                    aria-label="ジャンルで絞り込み"
                    className="flex flex-wrap items-center gap-1.5 bg-[#121215] p-1 border border-[#27272A]"
                  >
                    {MOVEMENT_FILTERS.map((filter) => {
                      const isActive = activeMovement === filter.id;
                      return (
                        <button
                          key={filter.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveMovement(filter.id)}
                          className={`px-3.5 py-2 min-h-[40px] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] ${
                            isActive
                              ? 'bg-[#F4F2ED] text-[#09090B]'
                              : 'text-[#A1A1AA] hover:text-[#F4F2ED]'
                          }`}
                        >
                          {filter.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative sm:w-64">
                    <Search className="w-4 h-4 text-[#71717A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="名前・クルー・曲名で探す"
                      aria-label="アーティストを検索"
                      className="w-full min-h-[40px] pl-10 pr-8 py-2 bg-[#121215] border border-[#27272A] text-sm text-[#F4F2ED] placeholder:text-[#71717A] focus:outline-none focus:border-[#F4F2ED]"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="検索をクリア"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#A1A1AA] hover:text-[#F4F2ED] p-1 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {filteredArtists.length === 0 ? (
                  <div className="py-14 px-6 border border-[#27272A] bg-[#121215] text-center">
                    <p className="text-sm text-[#F4F2ED]">
                      一致するアーティストが見つかりませんでした
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveMovement('all');
                        setSearchQuery('');
                      }}
                      className="mt-5 px-5 py-2.5 min-h-[40px] text-xs font-medium bg-[#F4F2ED] text-[#09090B] hover:bg-[#E11D48] hover:text-white transition-colors cursor-pointer"
                    >
                      すべて表示する
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredArtists.map((artist) => {
                      const isSaved = savedIds.includes(artist.id);
                      const artistHref = `/artists/${encodeURIComponent(artist.id)}`;
                      return (
                        <article
                          key={artist.id}
                          className="group border border-[#27272A] bg-[#121215] flex flex-col transition-colors duration-200 hover:border-[#52525B]"
                        >
                          <a
                            href={artistHref}
                            onClick={(e) => {
                              e.preventDefault();
                              navigateToArtist(artist);
                            }}
                            className="block w-full overflow-hidden border-b border-[#27272A] aspect-[4/3] bg-[#09090B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                          >
                            <ResilientImage
                              src={customImages[artist.id] || artist.imageUrl}
                              alt={`${artist.name}の写真`}
                              fallbackTitle={artist.name}
                              fallbackSubtitle={artist.styleLabel}
                              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                            />
                          </a>

                          <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                            <div>
                              <div className="flex flex-wrap items-center gap-2 text-xs font-mono-catalog text-[#A1A1AA]">
                                <span>{artist.styleLabel}</span>
                                <span aria-hidden="true">·</span>
                                <span>{artist.debutYear}年〜</span>
                              </div>

                              <h3 className="mt-2.5 font-display text-3xl font-semibold text-[#F4F2ED] tracking-tight">
                                <a
                                  href={artistHref}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    navigateToArtist(artist);
                                  }}
                                  className="hover:text-[#E11D48] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                                >
                                  {artist.name}
                                </a>
                              </h3>

                              <p className="mt-2.5 text-sm text-[#D4D4D8] leading-relaxed">
                                {artist.cardSummary}
                              </p>
                            </div>

                            <div className="pt-4 border-t border-[#27272A] flex items-center justify-between gap-4">
                              <a
                                href={artistHref}
                                onClick={(e) => {
                                  e.preventDefault();
                                  navigateToArtist(artist);
                                }}
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F4F2ED] hover:text-[#E11D48] transition-colors py-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                              >
                                <span>生涯と解説を読む</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </a>

                              <button
                                type="button"
                                onClick={() => toggleSaveArtist(artist.id)}
                                aria-label={
                                  isSaved
                                    ? `${artist.name}の保存を解除`
                                    : `${artist.name}を保存`
                                }
                                className={`inline-flex items-center gap-1.5 text-xs py-1.5 px-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] ${
                                  isSaved
                                    ? 'text-[#E11D48]'
                                    : 'text-[#A1A1AA] hover:text-[#F4F2ED]'
                                }`}
                              >
                                <Bookmark
                                  className="w-3.5 h-3.5"
                                  fill={isSaved ? 'currentColor' : 'none'}
                                />
                                <span>{isSaved ? '保存済み' : '保存'}</span>
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            </section>

            {/* Crew & Lineage Map Section */}
            <section id="crews" className="border-b border-[#27272A]">
              <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-20">
                <div className="mb-10">
                  <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#F4F2ED] tracking-tight">
                    クルー・相関図
                  </h2>
                  <p className="mt-2 text-sm text-[#A1A1AA]">
                    誰と誰が仲間で、どんな影響を与え合ったのか。名前を押すとその人のページが開きます。
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  {CREW_NETWORKS.map((crew) => {
                    const members = ARTISTS.filter((a) =>
                      crew.memberIds.includes(a.id),
                    );
                    return (
                      <div
                        key={crew.id}
                        className="border border-[#27272A] bg-[#121215] p-6 md:p-7 flex flex-col justify-between gap-6"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs font-mono-catalog text-[#A1A1AA]">
                            <span>{crew.origin}</span>
                            <span aria-hidden="true">·</span>
                            <span>{crew.era}</span>
                          </div>

                          <h3 className="mt-2 font-display text-2xl md:text-3xl font-semibold text-[#F4F2ED]">
                            {crew.name}
                          </h3>

                          <p className="mt-3 text-sm text-[#D4D4D8] leading-relaxed">
                            {crew.summary}
                          </p>

                          <p className="mt-4 pt-3 border-t border-[#27272A] font-mono-catalog text-xs text-[#A1A1AA]">
                            {crew.flowSteps}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          {members.map((member) => (
                            <a
                              key={member.id}
                              href={`/artists/${encodeURIComponent(member.id)}`}
                              onClick={(e) => {
                                e.preventDefault();
                                navigateToArtist(member);
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium border border-[#27272A] bg-[#09090B] text-[#F4F2ED] hover:border-[#E11D48] hover:text-[#E11D48] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                            >
                              <span>{member.name}</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </a>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Expanded Timeline */}
            <section id="timeline" className="border-b border-[#27272A]">
              <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-20">
                <div className="mb-10">
                  <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#F4F2ED] tracking-tight">
                    歴史年表（2010–2023）
                  </h2>
                  <p className="mt-2 text-sm text-[#A1A1AA]">
                    地下シーンの原点から現在までの転換点。クリックすると該当アーティストの解説が開きます。
                  </p>
                </div>

                <div className="divide-y divide-[#27272A] border-y border-[#27272A]">
                  {TIMELINE_MILESTONES.map((item, idx) => (
                    <a
                      key={`${item.year}-${item.work}-${idx}`}
                      href={`/artists/${encodeURIComponent(item.artistId)}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleOpenById(item.artistId);
                      }}
                      className="w-full text-left py-5 px-2 md:px-4 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline hover:bg-[#121215] transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                    >
                      <div className="md:col-span-2 font-mono-catalog text-sm text-[#F4F2ED]">
                        {item.year}
                      </div>

                      <div className="md:col-span-4">
                        <span className="font-display text-2xl text-[#F4F2ED] group-hover:text-[#E11D48] transition-colors">
                          {item.work}
                        </span>
                        <span className="ml-3 text-xs text-[#A1A1AA]">
                          {item.artistName}
                        </span>
                      </div>

                      <div className="md:col-span-5 text-sm text-[#D4D4D8] leading-relaxed">
                        {item.summary}
                      </div>

                      <div className="md:col-span-1 flex md:justify-end">
                        <ArrowUpRight className="w-4 h-4 text-[#71717A] group-hover:text-[#E11D48] transition-colors" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="bg-[#09090B] py-10">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateHome();
            }}
            className="font-display text-xl font-semibold text-[#F4F2ED]"
          >
            LINER NOTES
          </a>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#A1A1AA]">
            <a
              href="/#archive"
              onClick={(e) => {
                e.preventDefault();
                navigateHome('archive');
              }}
              className="hover:text-[#F4F2ED] transition-colors"
            >
              アーティスト
            </a>
            <a
              href="/#crews"
              onClick={(e) => {
                e.preventDefault();
                navigateHome('crews');
              }}
              className="hover:text-[#F4F2ED] transition-colors"
            >
              相関図
            </a>
            <a
              href="/#timeline"
              onClick={(e) => {
                e.preventDefault();
                navigateHome('timeline');
              }}
              className="hover:text-[#F4F2ED] transition-colors"
            >
              歴史年表
            </a>
            <button
              type="button"
              onClick={() => setIsSavedDrawerOpen(true)}
              className="hover:text-[#F4F2ED] transition-colors cursor-pointer"
            >
              保存済み ({savedIds.length})
            </button>
            <span aria-hidden="true" className="text-[#27272A]">
              |
            </span>
            <a
              href={siteXShareHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F4F2ED] transition-colors"
            >
              Xでシェア
            </a>
            <a
              href={siteLineShareHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F4F2ED] transition-colors"
            >
              LINEで送る
            </a>
            <button
              type="button"
              onClick={handleCopySiteUrl}
              className="inline-flex items-center gap-1 hover:text-[#F4F2ED] transition-colors cursor-pointer"
            >
              {siteCopied ? (
                <>
                  <Check className="w-3 h-3 text-[#E11D48]" />
                  <span>コピー済み</span>
                </>
              ) : (
                <>
                  <Link2 className="w-3 h-3" />
                  <span>URLコピー</span>
                </>
              )}
            </button>
          </div>
        </div>
      </footer>

      <SavedDrawer
        isOpen={isSavedDrawerOpen}
        savedArtists={savedArtists}
        onClose={() => setIsSavedDrawerOpen(false)}
        onSelectArtist={(artist) => navigateToArtist(artist)}
        onRemoveSaved={(id) => toggleSaveArtist(id)}
      />
    </div>
  );
}
