import { useState, useEffect, FormEvent } from 'react';
import {
  BookOpen,
  ExternalLink,
  Mail,
  Maximize2,
  Menu,
  PlayCircle,
  X,
} from 'lucide-react';
import {
  BiographyCategory,
  CondolenceEntry,
  GalleryCategory,
  Language,
  PORTRAIT_IMAGE_SRC,
  SCHLOSS_REAL_IMAGE_SRC,
  getMemorialContent,
} from './data/memorialData';
import { ArchivalImage } from './components/ArchivalImage';
import { BookCoverPlaceholder } from './components/BookCoverPlaceholder';
import { Modal } from './components/Modal';

type ActiveModalState =
  | { type: 'excerpt'; bookId: string }
  | { type: 'acquire'; bookId: string }
  | { type: 'photo'; photoId: string }
  | { type: 'condolence' }
  | { type: 'impressum' }
  | { type: 'datenschutz' }
  | null;

const LANG_STORAGE_KEY = 'pfander_memorial_lang';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'de';
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'en' || paramLang === 'de') {
      return paramLang;
    }
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'en' || stored === 'de') {
      return stored;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'de';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [bioFilter, setBioFilter] = useState<BiographyCategory>('alle');
  const [galleryFilter, setGalleryFilter] = useState<GalleryCategory>('alle');
  const [activeModal, setActiveModal] = useState<ActiveModalState>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // User-submitted condolences kept independently so initial entries translate cleanly
  const [userCondolences, setUserCondolences] = useState<CondolenceEntry[]>([]);
  const [condolenceAuthor, setCondolenceAuthor] = useState('');
  const [condolenceRelation, setCondolenceRelation] = useState('');
  const [condolenceMessage, setCondolenceMessage] = useState('');
  const [condolenceSubmitted, setCondolenceSubmitted] = useState(false);

  // Book acquisition inquiry state
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryNote, setInquiryNote] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  const content = getMemorialContent(lang);
  const {
    ui,
    biographyStations,
    literaryWorks,
    additionalWorks,
    galleryPhotos,
    youtubeChannel,
    youtubePlaylists,
    youtubeVideos,
    externalReferences,
    initialCondolences,
  } = content;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = ui.pageTitle;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang, ui.pageTitle]);

  const allCondolences = [...userCondolences, ...initialCondolences];

  const filteredStations =
    bioFilter === 'alle'
      ? biographyStations
      : biographyStations.filter((station) => station.category === bioFilter);

  const filteredPhotos =
    galleryFilter === 'alle'
      ? galleryPhotos
      : galleryPhotos.filter((photo) => photo.category === galleryFilter);

  const activeBook =
    activeModal?.type === 'excerpt' || activeModal?.type === 'acquire'
      ? literaryWorks.find((b) => b.id === activeModal.bookId) ?? null
      : null;

  const activePhoto =
    activeModal?.type === 'photo'
      ? activeModal.photoId === 'hero-portrait'
        ? {
            id: 'hero-portrait',
            category: 'familie' as const,
            categoryLabel: ui.hero.portraitTitle,
            src: PORTRAIT_IMAGE_SRC,
            alt: ui.hero.portraitAlt,
            title: ui.hero.portraitTitle,
            datePlace: ui.hero.portraitDatePlace,
            caption: ui.hero.portraitCaptionModal,
            sourceLabel: ui.hero.archiveLabel,
            sourceUrl: undefined,
          }
        : galleryPhotos.find((p) => p.id === activeModal.photoId) ?? null
      : null;

  const handleCondolenceSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!condolenceAuthor.trim() || !condolenceMessage.trim()) return;

    const formattedDate = new Intl.DateTimeFormat(
      lang === 'en' ? 'en-GB' : 'de-DE',
      {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }
    ).format(new Date());

    const newEntry: CondolenceEntry = {
      id: `c-${Date.now()}`,
      author: condolenceAuthor.trim(),
      relation:
        condolenceRelation.trim() || ui.modals.condolenceDefaultRelation,
      date: formattedDate,
      message: condolenceMessage.trim(),
    };

    setUserCondolences((prev) => [newEntry, ...prev]);
    setCondolenceAuthor('');
    setCondolenceRelation('');
    setCondolenceMessage('');
    setCondolenceSubmitted(true);
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inquiryName.trim() || !inquiryEmail.trim()) return;
    setInquirySent(true);
  };

  const openCondolenceModal = () => {
    setCondolenceSubmitted(false);
    setActiveModal({ type: 'condolence' });
  };

  const openAcquireModal = (bookId: string) => {
    setInquiryName('');
    setInquiryEmail('');
    setInquiryNote('');
    setInquirySent(false);
    setActiveModal({ type: 'acquire', bookId });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EE] text-[#1C1E21]">
      {/* Top Bar Contract: 3 Zones (Wordmark — 4 Nav Links — Language Switch & Primary Action) */}
      <header className="sticky top-0 z-40 bg-[#F7F4EE]/95 backdrop-blur-sm border-b border-[#DCD6CA]">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-6">
          <a
            href="#gedenken"
            className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-[#1A2738] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D3F]"
          >
            {ui.brandWordmark}
          </a>

          <nav
            aria-label={ui.navAriaLabel}
            className="hidden md:flex items-center gap-7 text-sm text-[#4A4D52] font-sans"
          >
            <a
              href="#gedenken"
              className="hover:text-[#1A2738] hover:underline underline-offset-4 decoration-[#8C6D3F] transition-colors duration-150 whitespace-nowrap shrink-0 py-1"
            >
              {ui.nav.memorial}
            </a>
            <a
              href="#lebensweg"
              className="hover:text-[#1A2738] hover:underline underline-offset-4 decoration-[#8C6D3F] transition-colors duration-150 whitespace-nowrap shrink-0 py-1"
            >
              {ui.nav.biography}
            </a>
            <a
              href="#werk"
              className="hover:text-[#1A2738] hover:underline underline-offset-4 decoration-[#8C6D3F] transition-colors duration-150 whitespace-nowrap shrink-0 py-1"
            >
              {ui.nav.works}
            </a>
            <a
              href="#andenken"
              className="hover:text-[#1A2738] hover:underline underline-offset-4 decoration-[#8C6D3F] transition-colors duration-150 whitespace-nowrap shrink-0 py-1"
            >
              {ui.nav.gallery}
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label={ui.langSwitchAria}
              className="inline-flex items-center border border-[#DCD6CA] bg-[#EFEAE0] p-0.5"
            >
              <button
                type="button"
                onClick={() => setLang('de')}
                aria-pressed={lang === 'de'}
                className={`px-2.5 py-1 min-h-[34px] text-[11px] font-medium tracking-wider transition-colors duration-150 ${
                  lang === 'de'
                    ? 'bg-[#1A2738] text-[#F7F4EE]'
                    : 'text-[#4A4D52] hover:text-[#1A2738]'
                }`}
              >
                DE
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2.5 py-1 min-h-[34px] text-[11px] font-medium tracking-wider transition-colors duration-150 ${
                  lang === 'en'
                    ? 'bg-[#1A2738] text-[#F7F4EE]'
                    : 'text-[#4A4D52] hover:text-[#1A2738]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={openCondolenceModal}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-xs font-medium tracking-wide bg-[#1A2738] text-[#F7F4EE] hover:bg-[#24364E] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D3F]"
            >
              {ui.condolenceButton}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? ui.menuCloseLabel : ui.menuOpenLabel}
              aria-expanded={mobileMenuOpen}
              className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center text-[#1A2738] hover:bg-[#EFEAE0] transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={1.5} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#DCD6CA] bg-[#F7F4EE] px-4 py-4 space-y-2">
            <a
              href="#gedenken"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm text-[#1A2738] border-b border-[#DCD6CA]/60"
            >
              {ui.nav.memorial}
            </a>
            <a
              href="#lebensweg"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm text-[#1A2738] border-b border-[#DCD6CA]/60"
            >
              {ui.nav.biography}
            </a>
            <a
              href="#werk"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm text-[#1A2738] border-b border-[#DCD6CA]/60"
            >
              {ui.works.heading}
            </a>
            <a
              href="#andenken"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm text-[#1A2738] border-b border-[#DCD6CA]/60"
            >
              {ui.gallery.heading}
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openCondolenceModal();
              }}
              className="w-full mt-2 py-2.5 px-4 text-xs font-medium bg-[#1A2738] text-[#F7F4EE] text-center"
            >
              {ui.condolenceOpenMobile}
            </button>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* 1. Hero-Sektion */}
        <section
          id="gedenken"
          className="border-b border-[#DCD6CA] bg-[#F7F4EE]"
        >
          <div className="max-w-[1180px] mx-auto px-4 sm:px-8 py-14 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#8C6D3F] font-sans mb-5">
                  <span>{ui.hero.kicker}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{ui.hero.years}</span>
                </div>

                <h1 className="font-serif text-[clamp(2.3rem,4.3vw,3.75rem)] leading-[1.08] font-medium text-[#1A2738] text-balance">
                  {ui.hero.headingTop}
                  <br />
                  {ui.hero.headingName}
                </h1>

                <p className="mt-5 text-base sm:text-lg tracking-wide text-[#4A4D52] tabular-nums font-sans">
                  {ui.hero.datesLine}
                </p>

                <div
                  className="w-20 h-px bg-[#8C6D3F]/60 my-8"
                  aria-hidden="true"
                />

                <blockquote className="max-w-xl">
                  <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[#1C1E21]">
                    {ui.hero.quote}
                  </p>
                  <footer className="mt-2 text-xs text-[#6C6F75] font-sans">
                    {ui.hero.quoteAttribution}
                  </footer>
                </blockquote>

                <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#4A4D52] max-w-xl">
                  {ui.hero.leadText}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#lebensweg"
                    className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] text-sm font-medium bg-[#1A2738] text-[#F7F4EE] hover:bg-[#24364E] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D3F]"
                  >
                    {ui.hero.ctaBio}
                  </a>
                  <a
                    href="#andenken"
                    className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] text-sm font-medium border border-[#1A2738]/30 text-[#1A2738] hover:border-[#1A2738] hover:bg-[#EFEAE0] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D3F]"
                  >
                    {ui.hero.ctaGallery}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-center">
                <figure className="bg-[#EFEAE0] border border-[#DCD6CA] p-3 sm:p-4 h-full flex flex-col justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveModal({
                        type: 'photo',
                        photoId: 'hero-portrait',
                      })
                    }
                    className="group relative overflow-hidden bg-[#1A2738]/5 aspect-[3/4] w-full block text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D3F]"
                    aria-label={ui.hero.portraitAria}
                  >
                    <ArchivalImage
                      src={PORTRAIT_IMAGE_SRC}
                      alt={ui.hero.portraitAlt}
                      fallbackLabel={ui.hero.portraitTitle}
                      fallbackSublabel={ui.modals.fallbackImageSublabel}
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#1A2738]/85 text-[#F7F4EE] text-[11px] font-sans opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150">
                      <Maximize2 className="w-3 h-3" strokeWidth={1.6} />
                      <span>{ui.hero.viewLabel}</span>
                    </span>
                  </button>
                  <figcaption className="pt-3 text-xs font-serif italic text-[#4A4D52] flex flex-wrap items-center justify-between gap-2">
                    <span>{ui.hero.portraitCaptionMain}</span>
                    <span className="font-sans not-italic text-[11px] text-[#6C6F75]">
                      {ui.hero.archiveLabel}
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Offizieller Nachruf der Familie & Weggefährten */}
            <div className="mt-14 pt-12 border-t border-[#DCD6CA]">
              <div className="bg-[#FBF9F5] border border-[#DCD6CA] p-7 sm:p-10 lg:p-12 max-w-4xl mx-auto">
                <p className="text-xs tracking-[0.16em] uppercase text-[#8C6D3F] font-sans mb-4">
                  {ui.obituary.kicker}
                </p>
                <p className="font-serif text-xl sm:text-2xl text-[#1A2738] leading-snug">
                  {ui.obituary.lead}
                </p>
                <div className="mt-5 pb-5 border-b border-[#DCD6CA]">
                  <p className="font-serif text-2xl sm:text-3xl font-medium text-[#1A2738]">
                    {ui.obituary.name}
                  </p>
                  <p className="mt-1 text-sm text-[#4A4D52] tabular-nums font-sans">
                    {ui.obituary.dates}
                  </p>
                </div>
                <div className="mt-5 space-y-4 text-[15px] sm:text-base leading-[1.75] text-[#4A4D52]">
                  {ui.obituary.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                <p className="mt-6 font-serif italic text-base text-[#1A2738]">
                  {ui.obituary.signature}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Über sein Leben & Wirken (Biografie) */}
        <section
          id="lebensweg"
          className="border-b border-[#DCD6CA] bg-[#EFEAE0]/55"
        >
          <div className="max-w-[1180px] mx-auto px-4 sm:px-8 py-16 sm:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Intro & Real Photograph in front of Schloss Hohenholz */}
              <div className="lg:col-span-5 lg:sticky lg:top-24">
                <p className="text-xs tracking-[0.16em] uppercase text-[#8C6D3F] font-sans mb-3">
                  {ui.biography.kicker}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A2738] leading-tight text-balance">
                  {ui.biography.heading}
                </h2>

                <p className="mt-6 text-[15px] sm:text-base leading-[1.75] text-[#1C1E21] first-letter:text-5xl first-letter:font-serif first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85] first-letter:text-[#1A2738]">
                  {ui.biography.introParagraph}
                </p>

                <figure className="mt-8 bg-[#FBF9F5] border border-[#DCD6CA] p-3">
                  <div className="aspect-[4/3] overflow-hidden bg-[#EFEAE0]">
                    <ArchivalImage
                      src={SCHLOSS_REAL_IMAGE_SRC}
                      alt={ui.biography.figureAlt}
                      fallbackLabel={ui.biography.figureFallback}
                      fallbackSublabel={ui.modals.fallbackImageSublabel}
                      className="w-full h-full object-cover object-[65%_25%]"
                    />
                  </div>
                  <figcaption className="pt-2.5 text-xs font-serif italic text-[#4A4D52] flex flex-wrap items-center justify-between gap-2">
                    <span>{ui.biography.figureCaption}</span>
                    <span className="font-sans not-italic text-[11px] text-[#6C6F75]">
                      {ui.hero.archiveLabel}
                    </span>
                  </figcaption>
                </figure>
              </div>

              {/* Right Structured Stations with Interactive Category Filter */}
              <div className="lg:col-span-7">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DCD6CA]">
                  <span className="text-xs tracking-[0.14em] uppercase text-[#6C6F75] font-sans">
                    {ui.biography.overviewLabel}
                  </span>

                  <div
                    role="tablist"
                    aria-label={ui.biography.filterAria}
                    className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFEAE0] border border-[#DCD6CA]"
                  >
                    {ui.biography.tabs.map((tab) => {
                      const active = bioFilter === tab.key;
                      return (
                        <button
                          key={tab.key}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setBioFilter(tab.key)}
                          className={`px-3 py-1.5 min-h-[34px] text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#8C6D3F] ${
                            active
                              ? 'bg-[#1A2738] text-[#F7F4EE]'
                              : 'text-[#4A4D52] hover:text-[#1A2738]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="divide-y divide-[#DCD6CA]">
                  {filteredStations.map((station, idx) => (
                    <article
                      key={station.id}
                      className="py-8 first:pt-7 last:pb-2 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6"
                    >
                      <div className="sm:col-span-4">
                        <p className="font-serif text-xl font-medium text-[#1A2738] tabular-nums">
                          {station.period}
                        </p>
                        <p className="mt-1 text-xs text-[#8C6D3F] font-sans tracking-wide">
                          0{idx + 1}. {station.categoryLabel}
                        </p>
                        <p className="mt-1 text-xs text-[#6C6F75] font-sans">
                          {station.location}
                        </p>
                      </div>

                      <div className="sm:col-span-8">
                        <h3 className="font-serif text-2xl font-medium text-[#1C1E21] leading-snug text-balance">
                          {station.title}
                        </h3>
                        <p className="mt-3 text-[15px] leading-[1.7] text-[#4A4D52] max-w-[65ch]">
                          {station.description}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Literarisches Werk & Bücher (Sonderbereich) */}
        <section id="werk" className="border-b border-[#DCD6CA] bg-[#F7F4EE]">
          <div className="max-w-[1180px] mx-auto px-4 sm:px-8 py-16 sm:py-24">
            <div className="max-w-2xl mb-12">
              <p className="text-xs tracking-[0.16em] uppercase text-[#8C6D3F] font-sans mb-3">
                {ui.works.kicker}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A2738] leading-tight text-balance">
                {ui.works.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4D52]">
                {ui.works.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {literaryWorks.map((book) => (
                <article
                  key={book.id}
                  className="bg-[#FBF9F5] border border-[#DCD6CA] flex flex-col justify-between"
                >
                  <div>
                    <BookCoverPlaceholder book={book} lang={lang} />

                    <div className="p-6 sm:p-7">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6C6F75] font-sans tabular-nums">
                        <span>{book.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{book.publisher}</span>
                      </div>

                      <h3 className="mt-2 font-serif text-2xl font-medium text-[#1A2738] leading-snug text-balance">
                        {book.title}
                      </h3>
                      <p className="mt-1 font-serif italic text-base text-[#8C6D3F] leading-snug">
                        {book.subtitle}
                      </p>

                      <p className="mt-4 text-sm leading-[1.7] text-[#4A4D52]">
                        {book.summary}
                      </p>

                      <div className="mt-4 pt-3 border-t border-[#DCD6CA]/60 space-y-1 text-xs text-[#6C6F75] font-sans">
                        <p>{book.pages}</p>
                        <p className="tabular-nums">
                          {ui.works.isbnPrefix} {book.isbn}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-4 border-t border-[#DCD6CA]/70 flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveModal({ type: 'excerpt', bookId: book.id })
                      }
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-medium bg-[#1A2738] text-[#F7F4EE] hover:bg-[#24364E] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D3F]"
                    >
                      <BookOpen className="w-3.5 h-3.5" strokeWidth={1.6} />
                      <span>{ui.works.excerptButton}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openAcquireModal(book.id)}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-medium border border-[#1A2738]/30 text-[#1A2738] hover:border-[#1A2738] hover:bg-[#EFEAE0] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D3F]"
                    >
                      <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.6} />
                      <span>{ui.works.acquireButton}</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Additional Bibliographic Works */}
            <div className="mt-12 pt-10 border-t border-[#DCD6CA]">
              <h3 className="font-serif text-2xl font-medium text-[#1A2738] mb-6">
                {ui.works.additionalHeading}
              </h3>
              <div className="divide-y divide-[#DCD6CA] border-y border-[#DCD6CA] bg-[#FBF9F5]">
                {additionalWorks.map((work) => (
                  <div
                    key={work.isbn}
                    className="p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-serif text-xl text-[#1A2738]">
                        {work.title}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6C6F75] font-sans tabular-nums">
                        <span>{work.authorCredit}</span>
                        <span aria-hidden="true">·</span>
                        <span>{work.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{work.publisher}</span>
                        {work.pages && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{work.pages}</span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span>ISBN {work.isbn}</span>
                      </div>
                    </div>

                    <a
                      href={work.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-medium border border-[#1A2738]/30 text-[#1A2738] hover:border-[#1A2738] hover:bg-[#EFEAE0] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                    >
                      <span>{ui.works.catalogEntryButton}</span>
                      <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.6} />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* YouTube-Kanal @Hautbaton: Lesungen & Videoessays */}
            <div className="mt-14 pt-12 border-t border-[#DCD6CA]">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                <div className="max-w-2xl">
                  <p className="text-xs tracking-[0.16em] uppercase text-[#8C6D3F] font-sans mb-2.5">
                    {ui.works.youtubeKicker}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1A2738]">
                    {ui.works.youtubeHeading}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A4D52]">
                    {ui.works.youtubeDescription}
                  </p>
                </div>

                <a
                  href={youtubeChannel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] text-xs font-medium bg-[#1A2738] text-[#F7F4EE] hover:bg-[#24364E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D3F]"
                >
                  <PlayCircle className="w-4 h-4" strokeWidth={1.6} />
                  <span>{ui.works.youtubeChannelCta}</span>
                </a>
              </div>

              {/* Playlists */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
                {youtubePlaylists.map((pl) => (
                  <a
                    key={pl.id}
                    href={pl.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-[#EFEAE0]/80 border border-[#DCD6CA] p-5 hover:border-[#1A2738] transition-colors flex flex-col justify-between gap-3"
                  >
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#8C6D3F] font-sans">
                        {ui.works.playlistPrefix} · {pl.kind}
                      </p>
                      <p className="mt-1.5 font-serif text-xl font-medium text-[#1A2738] group-hover:underline underline-offset-4 decoration-[#8C6D3F]">
                        {pl.title}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#4A4D52]">
                        {pl.subtitle}
                      </p>
                    </div>
                    <div className="pt-2 flex items-center justify-between text-xs font-medium text-[#1A2738]">
                      <span>{ui.works.playlistOpen}</span>
                      <ExternalLink
                        className="w-3.5 h-3.5 text-[#8C6D3F]"
                        strokeWidth={1.6}
                      />
                    </div>
                  </a>
                ))}
              </div>

              {/* Selected Essay & Analysis Videos */}
              <h4 className="font-serif text-xl font-medium text-[#1A2738] mb-4">
                {ui.works.essaysHeading}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {youtubeVideos.map((video) => (
                  <a
                    key={video.id}
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-[#FBF9F5] border border-[#DCD6CA] p-5 hover:border-[#1A2738] transition-colors flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-[11px] tracking-[0.12em] uppercase text-[#8C6D3F] font-sans">
                          {video.kind}
                        </span>
                        <PlayCircle
                          className="w-4 h-4 text-[#8C6D3F] shrink-0"
                          strokeWidth={1.6}
                        />
                      </div>
                      <p className="mt-1.5 font-serif text-lg font-medium text-[#1A2738] leading-snug group-hover:underline underline-offset-4 decoration-[#8C6D3F]">
                        {video.title}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#4A4D52]">
                        {video.subtitle}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Galerie & Andenken */}
        <section
          id="andenken"
          className="border-b border-[#DCD6CA] bg-[#EFEAE0]/55"
        >
          <div className="max-w-[1180px] mx-auto px-4 sm:px-8 py-16 sm:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div className="max-w-2xl">
                <p className="text-xs tracking-[0.16em] uppercase text-[#8C6D3F] font-sans mb-3">
                  {ui.gallery.kicker}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A2738] leading-tight text-balance">
                  {ui.gallery.heading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#4A4D52]">
                  {ui.gallery.description}
                </p>
              </div>

              <button
                type="button"
                onClick={openCondolenceModal}
                className="self-start md:self-auto inline-flex items-center justify-center px-5 py-2.5 min-h-[42px] text-xs font-medium border border-[#1A2738]/35 text-[#1A2738] hover:border-[#1A2738] hover:bg-[#FBF9F5] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D3F]"
              >
                {ui.gallery.shareMemoryButton}
              </button>
            </div>

            {/* Gallery Category Filter */}
            <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#DCD6CA]">
              <span className="text-xs tracking-[0.14em] uppercase text-[#6C6F75] font-sans tabular-nums">
                {ui.gallery.countOf(filteredPhotos.length, galleryPhotos.length)}
              </span>

              <div
                role="tablist"
                aria-label={ui.gallery.filterAria}
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFEAE0] border border-[#DCD6CA]"
              >
                {ui.gallery.tabs.map((tab) => {
                  const active = galleryFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setGalleryFilter(tab.key)}
                      className={`px-3 py-1.5 min-h-[34px] text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#8C6D3F] ${
                        active
                          ? 'bg-[#1A2738] text-[#F7F4EE]'
                          : 'text-[#4A4D52] hover:text-[#1A2738]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Real Gallery Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredPhotos.map((photo, index) => (
                <figure
                  key={photo.id}
                  className="bg-[#FBF9F5] border border-[#DCD6CA] p-3 flex flex-col justify-between"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveModal({ type: 'photo', photoId: photo.id })
                      }
                      className="group relative block w-full aspect-[4/3] overflow-hidden bg-[#EFEAE0] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D3F]"
                      aria-label={ui.gallery.enlargeAria(photo.title)}
                    >
                      <ArchivalImage
                        src={photo.src}
                        alt={photo.alt}
                        fallbackLabel={photo.title}
                        fallbackSublabel={ui.modals.fallbackImageSublabel}
                        className={`w-full h-full object-cover ${
                          photo.objectPosition ?? 'object-center'
                        } transition-transform duration-300 group-hover:scale-[1.02]`}
                      />
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#1A2738]/85 text-[#F7F4EE] text-[11px] font-sans opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150">
                        <Maximize2 className="w-3 h-3" strokeWidth={1.6} />
                        <span>{ui.gallery.viewLabel}</span>
                      </span>
                    </button>

                    <div className="px-2 pt-4 pb-2">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#8C6D3F] font-sans tracking-wide">
                        <span className="tabular-nums">
                          {ui.gallery.platePrefix}{' '}
                          {String(index + 2).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{photo.datePlace}</span>
                      </div>
                      <h3 className="mt-1 font-serif text-xl font-medium text-[#1A2738]">
                        {photo.title}
                      </h3>
                      <figcaption className="mt-1.5 text-xs leading-relaxed text-[#4A4D52]">
                        {photo.caption}
                      </figcaption>
                      {photo.sourceUrl ? (
                        <a
                          href={photo.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-[#8C6D3F] hover:underline"
                        >
                          <span>{photo.sourceLabel}</span>
                          <ExternalLink className="w-3 h-3" strokeWidth={1.6} />
                        </a>
                      ) : (
                        <p className="mt-3 text-[11px] text-[#6C6F75] font-sans">
                          {photo.sourceLabel}
                        </p>
                      )}
                    </div>
                  </div>
                </figure>
              ))}
            </div>

            {/* Verifizierte Quellen & Verweise im Internet */}
            <div className="mt-16 pt-12 border-t border-[#DCD6CA]">
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1A2738] mb-6">
                {ui.gallery.referencesHeading}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {externalReferences.map((ref) => (
                  <a
                    key={ref.url}
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-[#FBF9F5] border border-[#DCD6CA] p-5 hover:border-[#1A2738] transition-colors flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-serif text-lg font-medium text-[#1A2738] group-hover:underline underline-offset-4 decoration-[#8C6D3F]">
                          {ref.title}
                        </span>
                        <ExternalLink
                          className="w-4 h-4 text-[#8C6D3F] shrink-0 mt-1"
                          strokeWidth={1.6}
                        />
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#4A4D52]">
                        {ref.subtitle}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Quiet Remembrance / Condolences Strip */}
            <div className="mt-16 pt-12 border-t border-[#DCD6CA]">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1A2738]">
                  {ui.gallery.remembranceHeading}
                </h3>
                <p className="text-xs text-[#6C6F75] font-sans tabular-nums">
                  {ui.gallery.condolenceCount(allCondolences.length)}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {allCondolences.map((entry) => (
                  <blockquote
                    key={entry.id}
                    className="bg-[#FBF9F5] border border-[#DCD6CA] p-6 sm:p-7 flex flex-col justify-between"
                  >
                    <p className="font-serif italic text-lg leading-relaxed text-[#1C1E21]">
                      {lang === 'en'
                        ? `“${entry.message}”`
                        : `„${entry.message}“`}
                    </p>
                    <footer className="mt-5 pt-4 border-t border-[#DCD6CA]/70 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A4D52]">
                      <div>
                        <span className="font-medium text-[#1A2738]">
                          {entry.author}
                        </span>
                        <span
                          className="mx-1.5 text-[#8C6D3F]"
                          aria-hidden="true"
                        >
                          ·
                        </span>
                        <span>{entry.relation}</span>
                      </div>
                      <span className="text-[#6C6F75] tabular-nums">
                        {entry.date}
                      </span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 5. Fußzeile */}
      <footer className="bg-[#1A2738] text-[#F7F4EE]">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-8 py-12 sm:py-14">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#F7F4EE]/15">
            <div>
              <p className="font-serif text-2xl font-medium text-[#F7F4EE]">
                {ui.footer.heading}
              </p>
              <p className="mt-1.5 text-sm text-[#DCD6CA] tabular-nums">
                {ui.footer.datesPlace}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-[#DCD6CA] font-sans">
              <button
                type="button"
                onClick={openCondolenceModal}
                className="hover:text-[#F7F4EE] underline underline-offset-4 decoration-[#B89863]/60 transition-colors py-1"
              >
                {ui.footer.condolence}
              </button>
              <button
                type="button"
                onClick={() => setActiveModal({ type: 'impressum' })}
                className="hover:text-[#F7F4EE] underline underline-offset-4 decoration-[#B89863]/60 transition-colors py-1"
              >
                {ui.footer.impressum}
              </button>
              <button
                type="button"
                onClick={() => setActiveModal({ type: 'datenschutz' })}
                className="hover:text-[#F7F4EE] underline underline-offset-4 decoration-[#B89863]/60 transition-colors py-1"
              >
                {ui.footer.privacy}
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#B8C0CC]">
            <p>{ui.footer.summary}</p>
            <p className="tabular-nums shrink-0">{ui.footer.region}</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {/* 1. Leseprobe Modal */}
      <Modal
        isOpen={activeModal?.type === 'excerpt' && Boolean(activeBook)}
        onClose={() => setActiveModal(null)}
        kicker={
          activeBook
            ? ui.modals.excerptKicker(activeBook.year, activeBook.publisher)
            : undefined
        }
        title={activeBook ? activeBook.title : ''}
        closeLabel={ui.modals.closeLabel}
        maxWidthClass="max-w-2xl"
      >
        {activeBook && (
          <div>
            <p className="font-serif italic text-lg text-[#8C6D3F] mb-2">
              {activeBook.excerptChapter}
            </p>
            <p className="text-xs text-[#6C6F75] mb-6 pb-4 border-b border-[#DCD6CA]">
              {activeBook.excerptNote}
            </p>
            <div className="space-y-5 font-serif text-lg leading-[1.8] text-[#1C1E21] max-w-[65ch]">
              {activeBook.excerptParagraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? 'first-letter:text-4xl first-letter:font-medium first-letter:float-left first-letter:mr-2.5 first-letter:mt-1 first-letter:leading-[0.85] first-letter:text-[#1A2738]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#DCD6CA] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#6C6F75] tabular-nums">
                ISBN {activeBook.isbn}
              </span>
              <button
                type="button"
                onClick={() => openAcquireModal(activeBook.id)}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-medium bg-[#1A2738] text-[#F7F4EE] hover:bg-[#24364E] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.6} />
                <span>{ui.works.acquireButton}</span>
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* 2. Buch beziehen Modal */}
      <Modal
        isOpen={activeModal?.type === 'acquire' && Boolean(activeBook)}
        onClose={() => setActiveModal(null)}
        kicker={ui.modals.acquireKicker}
        title={activeBook ? activeBook.title : ''}
        closeLabel={ui.modals.closeLabel}
        maxWidthClass="max-w-xl"
      >
        {activeBook && (
          <div className="space-y-6">
            <div className="bg-[#EFEAE0] border border-[#DCD6CA] p-5 space-y-2 text-sm">
              <p className="font-medium text-[#1A2738]">
                {activeBook.authorCredit} {ui.modals.authorYearPrefix}{' '}
                {activeBook.year}
              </p>
              <p className="text-[#4A4D52]">{activeBook.acquisitionNote}</p>
              <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6C6F75] tabular-nums">
                <span>
                  {ui.modals.publisherLabel} {activeBook.publisher}
                </span>
                <span aria-hidden="true">·</span>
                <span>ISBN: {activeBook.isbn}</span>
              </div>
            </div>

            <div>
              <h4 className="font-serif text-xl text-[#1A2738] mb-3">
                {ui.modals.linksHeading}
              </h4>
              <div className="space-y-2.5">
                {activeBook.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 px-4 py-3 bg-[#F7F4EE] border border-[#DCD6CA] hover:border-[#1A2738] text-sm font-medium text-[#1A2738] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ExternalLink
                      className="w-4 h-4 text-[#8C6D3F] shrink-0"
                      strokeWidth={1.6}
                    />
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-[#DCD6CA]">
              <h4 className="font-serif text-xl text-[#1A2738] mb-3">
                {ui.modals.familyArchiveHeading}
              </h4>
              {inquirySent ? (
                <div className="p-4 bg-[#EFEAE0] border border-[#DCD6CA] text-sm text-[#1A2738]">
                  {ui.modals.inquiryThanks(inquiryName, activeBook.title)}{' '}
                  <a
                    href={`mailto:post@haus-hohenholz.de?subject=${encodeURIComponent(
                      ui.modals.inquiryMailSubject(
                        activeBook.title,
                        activeBook.isbn
                      )
                    )}`}
                    className="underline text-[#8C6D3F]"
                  >
                    post@haus-hohenholz.de
                  </a>{' '}
                  {ui.modals.inquiryContactNote}
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="acq-name"
                      className="block text-xs font-medium text-[#4A4D52] mb-1.5"
                    >
                      {ui.modals.inquiryNameLabel}
                    </label>
                    <input
                      id="acq-name"
                      type="text"
                      required
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      placeholder={ui.modals.inquiryNamePlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F4EE] border border-[#DCD6CA] focus:outline-none focus:border-[#1A2738]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="acq-email"
                      className="block text-xs font-medium text-[#4A4D52] mb-1.5"
                    >
                      {ui.modals.inquiryEmailLabel}
                    </label>
                    <input
                      id="acq-email"
                      type="email"
                      required
                      value={inquiryEmail}
                      onChange={(e) => setInquiryEmail(e.target.value)}
                      placeholder={ui.modals.inquiryEmailPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F4EE] border border-[#DCD6CA] focus:outline-none focus:border-[#1A2738]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="acq-note"
                      className="block text-xs font-medium text-[#4A4D52] mb-1.5"
                    >
                      {ui.modals.inquiryNoteLabel}
                    </label>
                    <textarea
                      id="acq-note"
                      rows={3}
                      value={inquiryNote}
                      onChange={(e) => setInquiryNote(e.target.value)}
                      placeholder={ui.modals.inquiryNotePlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F4EE] border border-[#DCD6CA] focus:outline-none focus:border-[#1A2738]"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="px-5 py-2.5 min-h-[42px] text-xs font-medium bg-[#1A2738] text-[#F7F4EE] hover:bg-[#24364E] transition-colors"
                    >
                      {ui.modals.inquirySubmit}
                    </button>
                    <a
                      href={`mailto:post@haus-hohenholz.de?subject=${encodeURIComponent(
                        ui.modals.inquiryMailSubject(
                          activeBook.title,
                          activeBook.isbn
                        )
                      )}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-medium border border-[#DCD6CA] text-[#1A2738] hover:bg-[#EFEAE0] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" strokeWidth={1.6} />
                      <span>{ui.modals.inquiryEmailButton}</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* 3. Photo Lightbox Modal */}
      <Modal
        isOpen={activeModal?.type === 'photo' && Boolean(activePhoto)}
        onClose={() => setActiveModal(null)}
        kicker={activePhoto ? activePhoto.datePlace : undefined}
        title={activePhoto ? activePhoto.title : ''}
        closeLabel={ui.modals.closeLabel}
        maxWidthClass="max-w-3xl"
      >
        {activePhoto && (
          <div>
            <div className="bg-[#EFEAE0] border border-[#DCD6CA] p-2">
              <ArchivalImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackLabel={activePhoto.title}
                fallbackSublabel={ui.modals.fallbackImageSublabel}
                className="w-full max-h-[60vh] object-contain mx-auto"
              />
            </div>
            <p className="mt-4 font-serif italic text-base text-[#4A4D52]">
              {activePhoto.caption}
            </p>
            <div className="mt-4 pt-3 border-t border-[#DCD6CA] flex items-center justify-between gap-4 text-xs">
              <span className="text-[#6C6F75]">{activePhoto.sourceLabel}</span>
              {activePhoto.sourceUrl && (
                <a
                  href={activePhoto.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#1A2738] font-medium hover:underline"
                >
                  <span>{ui.modals.photoOpenSource}</span>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.6} />
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* 4. Kondolenzbuch Modal */}
      <Modal
        isOpen={activeModal?.type === 'condolence'}
        onClose={() => setActiveModal(null)}
        kicker={ui.modals.condolenceKicker}
        title={ui.modals.condolenceTitle}
        closeLabel={ui.modals.closeLabel}
        maxWidthClass="max-w-xl"
      >
        {condolenceSubmitted ? (
          <div className="space-y-5">
            <p className="text-sm leading-relaxed text-[#1C1E21]">
              {ui.modals.condolenceThanks}
            </p>
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="px-5 py-2.5 min-h-[42px] text-xs font-medium bg-[#1A2738] text-[#F7F4EE] hover:bg-[#24364E] transition-colors"
            >
              {ui.modals.condolenceBackButton}
            </button>
          </div>
        ) : (
          <form onSubmit={handleCondolenceSubmit} className="space-y-4">
            <p className="text-sm leading-relaxed text-[#4A4D52]">
              {ui.modals.condolenceIntro}
            </p>

            <div>
              <label
                htmlFor="cond-author"
                className="block text-xs font-medium text-[#4A4D52] mb-1.5"
              >
                {ui.modals.condolenceAuthorLabel}
              </label>
              <input
                id="cond-author"
                type="text"
                required
                value={condolenceAuthor}
                onChange={(e) => setCondolenceAuthor(e.target.value)}
                placeholder={ui.modals.condolenceAuthorPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7F4EE] border border-[#DCD6CA] focus:outline-none focus:border-[#1A2738]"
              />
            </div>

            <div>
              <label
                htmlFor="cond-relation"
                className="block text-xs font-medium text-[#4A4D52] mb-1.5"
              >
                {ui.modals.condolenceRelationLabel}
              </label>
              <input
                id="cond-relation"
                type="text"
                value={condolenceRelation}
                onChange={(e) => setCondolenceRelation(e.target.value)}
                placeholder={ui.modals.condolenceRelationPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7F4EE] border border-[#DCD6CA] focus:outline-none focus:border-[#1A2738]"
              />
            </div>

            <div>
              <label
                htmlFor="cond-message"
                className="block text-xs font-medium text-[#4A4D52] mb-1.5"
              >
                {ui.modals.condolenceMessageLabel}
              </label>
              <textarea
                id="cond-message"
                rows={4}
                required
                value={condolenceMessage}
                onChange={(e) => setCondolenceMessage(e.target.value)}
                placeholder={ui.modals.condolenceMessagePlaceholder}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7F4EE] border border-[#DCD6CA] focus:outline-none focus:border-[#1A2738]"
              />
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-4 py-2.5 min-h-[42px] text-xs font-medium border border-[#DCD6CA] text-[#4A4D52] hover:text-[#1A2738]"
              >
                {ui.modals.condolenceCancel}
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 min-h-[42px] text-xs font-medium bg-[#1A2738] text-[#F7F4EE] hover:bg-[#24364E] transition-colors"
              >
                {ui.modals.condolenceSubmit}
              </button>
            </div>
          </form>
        )}
      </Modal>

      {/* 5. Impressum Modal */}
      <Modal
        isOpen={activeModal?.type === 'impressum'}
        onClose={() => setActiveModal(null)}
        kicker={ui.modals.impressumKicker}
        title={ui.modals.impressumTitle}
        closeLabel={ui.modals.closeLabel}
        maxWidthClass="max-w-xl"
      >
        <div className="space-y-4 text-sm leading-relaxed text-[#4A4D52]">
          <p className="font-medium text-[#1A2738]">{ui.modals.impressumOrg}</p>
          <p>
            {ui.modals.impressumAddressTitle}
            <br />
            {ui.modals.impressumAddressLine1}
            <br />
            {ui.modals.impressumEmailLine}
          </p>
          <div className="pt-2 border-t border-[#DCD6CA] text-xs space-y-2 text-[#6C6F75]">
            <p>
              <strong>{ui.modals.impressumCreditsLabel}</strong>{' '}
              {ui.modals.impressumCreditsText}
            </p>
          </div>
        </div>
      </Modal>

      {/* 6. Datenschutz Modal */}
      <Modal
        isOpen={activeModal?.type === 'datenschutz'}
        onClose={() => setActiveModal(null)}
        kicker={ui.modals.privacyKicker}
        title={ui.modals.privacyTitle}
        closeLabel={ui.modals.closeLabel}
        maxWidthClass="max-w-xl"
      >
        <div className="space-y-4 text-sm leading-relaxed text-[#4A4D52]">
          <p className="font-medium text-[#1A2738]">
            {ui.modals.privacySubheading}
          </p>
          <p>{ui.modals.privacyP1}</p>
          <p>
            <strong>{ui.modals.privacyP2Title}</strong> {ui.modals.privacyP2Text}
          </p>
        </div>
      </Modal>
    </div>
  );
}
