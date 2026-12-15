import {useState} from 'react';
import {Menu, X} from 'lucide-react';

interface HeaderProps {
  savedCount: number;
  onOpenSaved: () => void;
  onOpenLeadDossier: () => void;
  onNavigateHome: () => void;
  onNavigateSection: (sectionId: 'archive' | 'crews' | 'timeline') => void;
}

export function Header({
  savedCount,
  onOpenSaved,
  onOpenLeadDossier,
  onNavigateHome,
  onNavigateSection,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    closeMenu();
    onNavigateHome();
  };

  const handleSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: 'archive' | 'crews' | 'timeline',
  ) => {
    e.preventDefault();
    closeMenu();
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#09090B]/92 backdrop-blur-md border-b border-[#27272A]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        <a
          href="/"
          onClick={handleHomeClick}
          className="font-display text-2xl font-semibold tracking-tight text-[#F4F2ED] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] rounded-sm"
        >
          LINER NOTES
        </a>

        <nav
          aria-label="メインナビゲーション"
          className="hidden md:flex items-center gap-7 text-sm text-[#A1A1AA]"
        >
          <a
            href="/#archive"
            onClick={(e) => handleSectionClick(e, 'archive')}
            className="hover:text-[#F4F2ED] hover:underline underline-offset-8 decoration-[#E11D48] transition-colors whitespace-nowrap shrink-0 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] rounded-sm"
          >
            アーティスト
          </a>
          <a
            href="/#crews"
            onClick={(e) => handleSectionClick(e, 'crews')}
            className="hover:text-[#F4F2ED] hover:underline underline-offset-8 decoration-[#E11D48] transition-colors whitespace-nowrap shrink-0 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] rounded-sm"
          >
            相関図
          </a>
          <a
            href="/#timeline"
            onClick={(e) => handleSectionClick(e, 'timeline')}
            className="hover:text-[#F4F2ED] hover:underline underline-offset-8 decoration-[#E11D48] transition-colors whitespace-nowrap shrink-0 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] rounded-sm"
          >
            歴史年表
          </a>
          <button
            type="button"
            onClick={onOpenSaved}
            className="hover:text-[#F4F2ED] hover:underline underline-offset-8 decoration-[#E11D48] transition-colors whitespace-nowrap shrink-0 py-2 cursor-pointer tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] rounded-sm"
          >
            {savedCount > 0 ? `保存済み (${savedCount})` : 'マイリスト'}
          </button>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              closeMenu();
              onOpenLeadDossier();
            }}
            className="hidden sm:inline-flex items-center px-4 py-2 min-h-[40px] text-xs font-medium bg-[#F4F2ED] text-[#09090B] hover:bg-[#E11D48] hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
          >
            XXXTENTACIONを読む
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-[#27272A] text-[#F4F2ED] hover:border-[#F4F2ED] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="モバイルナビゲーション"
          className="md:hidden border-t border-[#27272A] bg-[#09090B] px-6 py-4 flex flex-col divide-y divide-[#27272A]"
        >
          <a
            href="/#archive"
            onClick={(e) => handleSectionClick(e, 'archive')}
            className="py-3.5 text-sm text-[#F4F2ED] hover:text-[#E11D48] transition-colors"
          >
            アーティスト一覧
          </a>
          <a
            href="/#crews"
            onClick={(e) => handleSectionClick(e, 'crews')}
            className="py-3.5 text-sm text-[#F4F2ED] hover:text-[#E11D48] transition-colors"
          >
            クルー・相関図
          </a>
          <a
            href="/#timeline"
            onClick={(e) => handleSectionClick(e, 'timeline')}
            className="py-3.5 text-sm text-[#F4F2ED] hover:text-[#E11D48] transition-colors"
          >
            歴史年表
          </a>
          <button
            type="button"
            onClick={() => {
              closeMenu();
              onOpenSaved();
            }}
            className="py-3.5 text-left text-sm text-[#F4F2ED] hover:text-[#E11D48] transition-colors tabular-nums cursor-pointer"
          >
            {savedCount > 0 ? `保存済み (${savedCount})` : 'マイリスト'}
          </button>
          <div className="pt-4 pb-1 sm:hidden">
            <button
              type="button"
              onClick={() => {
                closeMenu();
                onOpenLeadDossier();
              }}
              className="w-full py-3 min-h-[44px] text-xs font-medium bg-[#F4F2ED] text-[#09090B] hover:bg-[#E11D48] hover:text-white transition-colors cursor-pointer"
            >
              XXXTENTACIONを読む
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
