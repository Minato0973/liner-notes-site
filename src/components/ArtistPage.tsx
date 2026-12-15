import {ChangeEvent, useEffect, useRef, useState} from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  ChevronRight,
  ExternalLink,
  ImagePlus,
  Link2,
  Play,
  RotateCcw,
  Share2,
} from 'lucide-react';
import {ArtistDossier} from '../data/artists';
import {ResilientImage} from './ResilientImage';

interface ArtistPageProps {
  artist: ArtistDossier;
  customImageUrl?: string;
  onSetCustomImage: (artistId: string, dataUrl: string | null) => void;
  isSaved: boolean;
  onToggleSave: (artistId: string) => void;
  onBackHome: () => void;
  onNavigateArchive: () => void;
  onSelectArtist: (artist: ArtistDossier) => void;
  allArtists: ArtistDossier[];
}

function resizeImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 1000;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = () => reject(new Error('Invalid image'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Read failed'));
    reader.readAsDataURL(file);
  });
}

export function ArtistPage({
  artist,
  customImageUrl,
  onSetCustomImage,
  isSaved,
  onToggleSave,
  onBackHome,
  onNavigateArchive,
  onSelectArtist,
  allArtists,
}: ArtistPageProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setUploadError(null);
    setCopied(false);

    const handleScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(100);
        return;
      }
      setScrollProgress(Math.min(100, Math.round((window.scrollY / maxScroll) * 100)));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, [artist.id]);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      setUploadError(null);
      const resized = await resizeImageToDataUrl(file);
      onSetCustomImage(artist.id, resized);
    } catch {
      setUploadError('画像の読み込みに失敗しました。別の画像でお試しください。');
    }
  };

  const shareUrl = `${window.location.origin}/artists/${encodeURIComponent(artist.id)}`;
  const shareText = `${artist.name}の生涯・音楽の特徴・代表曲【和訳付き】 | LINER NOTES`;
  const xShareHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
  const lineShareHref = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const activeImage = customImageUrl || artist.imageUrl;
  const relatedArtists = allArtists.filter((item) =>
    artist.relatedArtistIds.includes(item.id),
  );
  const currentIndex = allArtists.findIndex((item) => item.id === artist.id);
  const nextArtist =
    currentIndex >= 0 ? allArtists[(currentIndex + 1) % allArtists.length] : null;

  return (
    <div className="bg-[#09090B]">
      {/* Reading progress bar fixed below header */}
      <div className="sticky top-16 z-20 h-[2px] w-full bg-[#18181B]">
        <div
          className="h-full bg-[#E11D48] transition-transform duration-150 origin-left"
          style={{transform: `scaleX(${scrollProgress / 100})`}}
        />
      </div>

      <article className="max-w-[820px] mx-auto px-6 md:px-10 py-10 md:py-14">
        {/* Top Breadcrumb & Quick Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-[#27272A]">
          <nav aria-label="パンくずリスト" className="flex items-center gap-1.5 text-xs text-[#A1A1AA]">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 hover:text-[#F4F2ED] transition-colors py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>トップ</span>
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#52525B]" aria-hidden="true" />
            <button
              type="button"
              onClick={onNavigateArchive}
              className="hover:text-[#F4F2ED] transition-colors py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
            >
              アーティスト
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#52525B]" aria-hidden="true" />
            <span className="text-[#F4F2ED]">{artist.name}</span>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={xShareHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center min-h-[36px] px-3 py-1.5 text-xs text-[#D4D4D8] border border-[#27272A] hover:border-[#F4F2ED] hover:text-[#F4F2ED] transition-colors whitespace-nowrap shrink-0"
            >
              Xで共有
            </a>
            <a
              href={lineShareHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center min-h-[36px] px-3 py-1.5 text-xs text-[#D4D4D8] border border-[#27272A] hover:border-[#F4F2ED] hover:text-[#F4F2ED] transition-colors whitespace-nowrap shrink-0"
            >
              LINEで送る
            </a>
            <button
              type="button"
              onClick={() => onToggleSave(artist.id)}
              className={`inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] ${
                isSaved
                  ? 'bg-[#E11D48] border-[#E11D48] text-white'
                  : 'bg-transparent border-[#27272A] text-[#F4F2ED] hover:border-[#F4F2ED]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
              <span>{isSaved ? '保存済み' : '保存'}</span>
            </button>
          </div>
        </div>

        {/* Artist Title Header */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono-catalog text-[#A1A1AA] mb-4">
            <span>{artist.styleLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{artist.activeYears}</span>
            <span aria-hidden="true">·</span>
            <span>{artist.origin}</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl font-semibold tracking-tight text-[#F4F2ED] editorial-balance leading-[1.08]">
            {artist.name}
          </h1>

          <p className="mt-4 text-lg text-[#D4D4D8] leading-relaxed">
            {artist.tagline}
          </p>
        </header>

        {/* Cover Photo */}
        <figure className="mb-10">
          <div className="overflow-hidden border border-[#27272A] bg-[#121215]">
            <ResilientImage
              src={activeImage}
              alt={`${artist.name}の写真`}
              fallbackTitle={artist.name}
              fallbackSubtitle={artist.styleLabel}
              className="w-full h-[260px] sm:h-[400px] object-cover"
            />
          </div>

          <div className="mt-3 flex items-center justify-end gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 text-xs text-[#71717A] hover:text-[#F4F2ED] transition-colors py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
            >
              <ImagePlus className="w-3.5 h-3.5" />
              <span>写真変更</span>
            </button>
            {customImageUrl && (
              <button
                type="button"
                onClick={() => onSetCustomImage(artist.id, null)}
                className="inline-flex items-center gap-1 text-xs text-[#71717A] hover:text-[#E11D48] transition-colors py-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>戻す</span>
              </button>
            )}
          </div>
          {uploadError && (
            <p className="mt-2 text-xs text-[#E11D48]">{uploadError}</p>
          )}
        </figure>

        {/* Basic Info Strip */}
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-4 py-6 border-y border-[#27272A] mb-12 text-sm">
          <div>
            <dt className="text-xs text-[#71717A]">本名</dt>
            <dd className="mt-1 text-[#F4F2ED]">{artist.birthName}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#71717A]">所属 / クルー</dt>
            <dd className="mt-1 text-[#F4F2ED]">{artist.crew}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#71717A]">代表アルバム</dt>
            <dd className="mt-1 text-[#F4F2ED]">
              {artist.essentialAlbum.title}（{artist.essentialAlbum.year}年）
            </dd>
          </div>
        </dl>

        {/* Section 01: 生涯 */}
        <section className="mb-12">
          <h2 className="text-xl md:text-2xl font-semibold text-[#F4F2ED] mb-8">
            <span className="font-mono-catalog text-sm text-[#E11D48] mr-3">
              01.
            </span>
            生涯（生い立ち・心の闇・これまで）
          </h2>

          <div className="space-y-10">
            {artist.lifeSections.map((section) => (
              <div key={section.stage} className="space-y-4">
                <div>
                  <p className="font-mono-catalog text-xs text-[#A1A1AA]">
                    {section.stage}
                  </p>
                  <h3 className="mt-1 text-lg font-medium text-[#F4F2ED]">
                    {section.title}
                  </h3>
                </div>

                <div className="space-y-4">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[15px] md:text-base leading-[1.85] text-[#D4D4D8]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pull Quote */}
        <blockquote className="my-12 py-8 border-y border-[#27272A]">
          <p className="font-display text-2xl md:text-3xl italic text-[#F4F2ED] leading-snug">
            「{artist.quote}」
          </p>
        </blockquote>

        {/* Section 02: 音楽の特徴 */}
        <section className="mb-12">
          <h2 className="text-xl md:text-2xl font-semibold text-[#F4F2ED] mb-6">
            <span className="font-mono-catalog text-sm text-[#E11D48] mr-3">
              02.
            </span>
            音楽の特徴
          </h2>

          <div className="space-y-5 mb-8">
            {artist.musicParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[15px] md:text-base leading-[1.85] text-[#D4D4D8]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="border border-[#27272A] bg-[#121215] p-6">
            <h3 className="text-xs font-mono-catalog text-[#A1A1AA] mb-4">
              サウンドのポイント
            </h3>
            <ul className="space-y-3 text-sm text-[#E4E4E7]">
              {artist.musicPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="font-mono-catalog text-xs text-[#E11D48] mt-1">
                    0{idx + 1}
                  </span>
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 03: 代表曲 */}
        <section className="mb-14">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
            <h2 className="text-xl md:text-2xl font-semibold text-[#F4F2ED]">
              <span className="font-mono-catalog text-sm text-[#E11D48] mr-3">
                03.
              </span>
              代表曲
            </h2>
            <span className="text-xs text-[#71717A]">
              曲名からYouTubeへ飛べます
            </span>
          </div>

          <p className="text-sm text-[#A1A1AA] mb-6">
            代表作『{artist.essentialAlbum.title}』：{artist.essentialAlbum.note}
          </p>

          <div className="divide-y divide-[#27272A] border-y border-[#27272A]">
            {artist.essentialTracks.map((track) => {
              const query = encodeURIComponent(`${artist.name} ${track.title}`);
              const youtubeUrl = `https://www.youtube.com/results?search_query=${query}`;
              const spotifyUrl = `https://open.spotify.com/search/${query}`;

              return (
                <div key={track.number} className="py-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                    >
                      <span className="font-mono-catalog text-xs text-[#E11D48]">
                        {track.number}
                      </span>
                      <h3 className="text-base font-medium text-[#F4F2ED] group-hover:text-[#E11D48] transition-colors underline decoration-transparent group-hover:decoration-[#E11D48] underline-offset-4">
                        {track.title}
                      </h3>
                      <span className="font-mono-catalog text-xs text-[#71717A]">
                        {track.album} · {track.year}
                      </span>
                    </a>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium border border-[#27272A] bg-[#121215] text-[#F4F2ED] hover:border-[#E11D48] hover:text-[#E11D48] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>YouTube</span>
                      </a>
                      <a
                        href={spotifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium border border-[#27272A] bg-[#121215] text-[#D4D4D8] hover:border-[#F4F2ED] hover:text-[#F4F2ED] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>Spotify</span>
                      </a>
                    </div>
                  </div>

                  <p className="mt-3 pl-7 text-sm leading-relaxed text-[#D4D4D8]">
                    {track.note}
                  </p>
                  <p className="mt-1.5 pl-7 text-xs leading-relaxed text-[#A1A1AA]">
                    背景：{track.lyricMeaning}
                  </p>

                  <div className="mt-3.5 ml-7 p-4 border border-[#27272A] bg-[#121215]">
                    <p className="font-mono-catalog text-xs sm:text-[13px] text-[#F4F2ED] leading-relaxed">
                      “{track.lyricQuote.en}”
                    </p>
                    <p className="mt-1.5 text-xs text-[#A1A1AA] leading-relaxed">
                      訳：{track.lyricQuote.ja}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Related Artists */}
        {relatedArtists.length > 0 && (
          <section className="mb-12 pt-8 border-t border-[#27272A]">
            <h2 className="text-xs font-mono-catalog text-[#A1A1AA] mb-4">
              つながりの深いアーティスト
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedArtists.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectArtist(rel)}
                  className="text-left p-4 border border-[#27272A] bg-[#121215] hover:border-[#F4F2ED] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                >
                  <p className="font-display text-xl text-[#F4F2ED]">{rel.name}</p>
                  <p className="mt-1 text-xs text-[#A1A1AA]">{rel.styleLabel}</p>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Share Bar */}
        <section className="mb-12 py-6 border-y border-[#27272A] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-[#D4D4D8]">
            <Share2 className="w-4 h-4 text-[#E11D48]" />
            <span>このページをシェア</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={xShareHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 text-xs font-medium bg-[#121215] border border-[#27272A] text-[#F4F2ED] hover:border-[#F4F2ED] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
            >
              Xでシェア
            </a>
            <a
              href={lineShareHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 text-xs font-medium bg-[#121215] border border-[#27272A] text-[#F4F2ED] hover:border-[#F4F2ED] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
            >
              LINEで送る
            </a>
            <button
              type="button"
              onClick={handleCopyUrl}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-medium bg-[#121215] border border-[#27272A] text-[#F4F2ED] hover:border-[#F4F2ED] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#E11D48]" />
                  <span>コピー済み</span>
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5" />
                  <span>URLをコピー</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* Bottom Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-[#27272A]">
          <button
            type="button"
            onClick={onNavigateArchive}
            className="inline-flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-[#F4F2ED] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>アーティスト一覧へ戻る</span>
          </button>

          {nextArtist && (
            <div className="flex items-center justify-between sm:justify-end gap-4">
              <div className="text-left sm:text-right">
                <p className="text-xs font-mono-catalog text-[#A1A1AA]">
                  次のアーティスト
                </p>
                <p className="font-display text-xl text-[#F4F2ED]">
                  {nextArtist.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectArtist(nextArtist)}
                className="px-5 py-2.5 min-h-[44px] text-sm font-medium bg-[#F4F2ED] text-[#09090B] hover:bg-[#E11D48] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
              >
                {nextArtist.name} を読む
              </button>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
