import { useState } from 'react';
import { BookWork, Language } from '../data/memorialData';

interface BookCoverPlaceholderProps {
  book: BookWork;
  lang?: Language;
}

export function BookCoverPlaceholder({
  book,
  lang = 'de',
}: BookCoverPlaceholderProps) {
  const [coverFailed, setCoverFailed] = useState(false);

  if (book.coverSrc && !coverFailed) {
    return (
      <div className="relative bg-[#EFEAE0] border-b border-[#DCD6CA] p-6 sm:p-8 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[205px] aspect-[3/4] bg-[#FBF9F5] border border-[#DCD6CA] shadow-[0_14px_28px_-10px_rgba(26,39,56,0.28)] overflow-hidden">
          <img
            src={book.coverSrc}
            alt={
              lang === 'en'
                ? `Original cover: ${book.title} by ${book.authorCredit}`
                : `Originalcover: ${book.title} von ${book.authorCredit}`
            }
            referrerPolicy="no-referrer"
            onError={() => setCoverFailed(true)}
            className="w-full h-full object-cover"
          />
        </div>
        <span className="mt-3 text-[11px] tracking-wide text-[#6C6F75] font-sans">
          {lang === 'en'
            ? `Original cover · ${book.year} Edition`
            : `Originalcover · Ausgabe ${book.year}`}
        </span>
      </div>
    );
  }

  const themeStyles = {
    navy: {
      bg: 'bg-[#1A2738]',
      spine: 'bg-[#121B28]',
      text: 'text-[#F7F4EE]',
      subtext: 'text-[#DCD6CA]',
      accent: 'border-[#B89863]/55',
      foil: '#B89863',
    },
    anthracite: {
      bg: 'bg-[#23262B]',
      spine: 'bg-[#181A1E]',
      text: 'text-[#F7F4EE]',
      subtext: 'text-[#D0CBC2]',
      accent: 'border-[#B89863]/55',
      foil: '#B89863',
    },
    ivory: {
      bg: 'bg-[#EDE6D8]',
      spine: 'bg-[#DFD6C4]',
      text: 'text-[#1A2738]',
      subtext: 'text-[#4A4D52]',
      accent: 'border-[#8C6D3F]/45',
      foil: '#8C6D3F',
    },
  }[book.coverTheme];

  return (
    <div className="relative bg-[#EFEAE0] border-b border-[#DCD6CA] p-6 sm:p-8 flex flex-col items-center justify-center">
      {/* Typographic Hardcover Binding for editions without digitized cover scan */}
      <div
        className={`relative w-full max-w-[205px] aspect-[3/4] ${themeStyles.bg} shadow-[0_14px_28px_-10px_rgba(26,39,56,0.28)] flex overflow-hidden`}
      >
        <div
          className={`w-3.5 shrink-0 ${themeStyles.spine} border-r border-black/15`}
          aria-hidden="true"
        />

        <div className="flex-1 p-3.5 flex flex-col">
          <div
            className={`flex-1 border ${themeStyles.accent} p-3.5 flex flex-col justify-between text-center`}
          >
            <p
              className={`text-[10px] uppercase tracking-[0.15em] font-sans ${themeStyles.subtext} line-clamp-2`}
            >
              {book.authorCredit}
            </p>

            <div className="my-2 flex justify-center" aria-hidden="true">
              {book.motif === 'manor' && (
                <svg
                  width="50"
                  height="36"
                  viewBox="0 0 64 44"
                  fill="none"
                  stroke={themeStyles.foil}
                  strokeWidth="1.2"
                >
                  <path d="M8 38H56" />
                  <path d="M13 38V20L32 10L51 20V38" />
                  <path d="M25 38V27H39V38" />
                  <path d="M18 24H21V29H18V24ZM43 24H46V29H43V24Z" />
                  <path d="M28 17L32 14L36 17" />
                </svg>
              )}
              {book.motif === 'scales' && (
                <svg
                  width="44"
                  height="36"
                  viewBox="0 0 54 44"
                  fill="none"
                  stroke={themeStyles.foil}
                  strokeWidth="1.2"
                >
                  <path d="M27 7V36" />
                  <path d="M18 36H36" />
                  <path d="M12 14H42" />
                  <path d="M12 14L7 25H17L12 14Z" />
                  <path d="M42 14L37 25H47L42 14Z" />
                </svg>
              )}
              {book.motif === 'quill' && (
                <svg
                  width="40"
                  height="36"
                  viewBox="0 0 48 44"
                  fill="none"
                  stroke={themeStyles.foil}
                  strokeWidth="1.2"
                >
                  <path d="M12 36C18 28 24 18 36 8C34 18 29 26 18 32L12 36Z" />
                  <path d="M10 38L16 33" />
                  <path d="M20 28C23 24 27 19 31 15" />
                </svg>
              )}
            </div>

            <div>
              <h4
                className={`font-serif text-base leading-tight font-medium ${themeStyles.text} text-balance`}
              >
                {book.title}
              </h4>
              <p
                className={`mt-1.5 text-[10px] leading-snug font-sans ${themeStyles.subtext} line-clamp-2`}
              >
                {book.subtitle}
              </p>
            </div>

            <p
              className={`text-[10px] tracking-[0.16em] tabular-nums font-sans ${themeStyles.subtext}`}
            >
              {book.year}
            </p>
          </div>
        </div>
      </div>

      <span className="mt-3 text-[11px] tracking-wide text-[#6C6F75] font-sans">
        {lang === 'en'
          ? `Publisher binding · ${book.publisher}`
          : `Verlagseinband · ${book.publisher}`}
      </span>
    </div>
  );
}
