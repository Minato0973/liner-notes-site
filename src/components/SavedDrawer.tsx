import {useEffect} from 'react';
import {ArrowUpRight, Trash2, X} from 'lucide-react';
import {ArtistDossier} from '../data/artists';

interface SavedDrawerProps {
  isOpen: boolean;
  savedArtists: ArtistDossier[];
  onClose: () => void;
  onSelectArtist: (artist: ArtistDossier) => void;
  onRemoveSaved: (artistId: string) => void;
}

export function SavedDrawer({
  isOpen,
  savedArtists,
  onClose,
  onSelectArtist,
  onRemoveSaved,
}: SavedDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#09090B] border-l border-[#27272A] h-full flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 h-16 border-b border-[#27272A] flex items-center justify-between gap-4">
          <h2
            id="saved-drawer-title"
            className="text-sm font-medium text-[#F4F2ED] whitespace-nowrap"
          >
            保存したアーティスト（{savedArtists.length}）
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="閉じる"
            className="inline-flex items-center justify-center w-10 h-10 text-[#A1A1AA] hover:text-[#F4F2ED] border border-[#27272A] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {savedArtists.length === 0 ? (
            <div className="py-14 text-center border border-[#27272A] bg-[#121215] px-6">
              <p className="text-sm text-[#F4F2ED] font-medium">
                まだ保存されていません
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                気になるアーティストの解説ページで「保存」を押すと、ここにまとまります。
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#27272A]">
              {savedArtists.map((artist) => (
                <li key={artist.id} className="py-5 first:pt-0">
                  <div className="flex items-start justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectArtist(artist);
                      }}
                      className="text-left group flex-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                    >
                      <div className="flex items-center gap-2 text-xs font-mono-catalog text-[#A1A1AA]">
                        <span>{artist.activeYears}</span>
                        <span aria-hidden="true">·</span>
                        <span>{artist.styleLabel}</span>
                      </div>
                      <div className="mt-1 flex items-center gap-1.5">
                        <span className="font-display text-2xl text-[#F4F2ED] group-hover:text-[#E11D48] transition-colors">
                          {artist.name}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#E11D48] transition-colors" />
                      </div>
                      <p className="mt-1.5 text-xs text-[#A1A1AA] line-clamp-2 leading-relaxed">
                        {artist.cardSummary}
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => onRemoveSaved(artist.id)}
                      aria-label={`${artist.name}を削除`}
                      className="inline-flex items-center justify-center w-9 h-9 text-[#71717A] hover:text-[#E11D48] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
