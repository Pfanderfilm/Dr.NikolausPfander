export type Language = 'de' | 'en';

export type BiographyCategory =
  | 'alle'
  | 'jurist'
  | 'pionier'
  | 'hohenholz'
  | 'autor';

export type GalleryCategory =
  | 'alle'
  | 'studium'
  | 'familie'
  | 'pionier'
  | 'hohenholz';

export interface BiographyStation {
  id: string;
  period: string;
  category: Exclude<BiographyCategory, 'alle'>;
  categoryLabel: string;
  title: string;
  location: string;
  description: string;
}

export interface BookLink {
  label: string;
  url: string;
}

export interface BookWork {
  id: string;
  title: string;
  subtitle: string;
  authorCredit: string;
  year: string;
  publisher: string;
  series?: string;
  pages: string;
  isbn: string;
  coverSrc?: string;
  coverTheme: 'navy' | 'anthracite' | 'ivory';
  motif: 'manor' | 'scales' | 'quill';
  summary: string;
  excerptChapter: string;
  excerptNote: string;
  excerptParagraphs: string[];
  links: BookLink[];
  acquisitionNote: string;
}

export interface AdditionalWork {
  title: string;
  authorCredit: string;
  year: string;
  publisher: string;
  pages?: string;
  isbn: string;
  url: string;
}

export interface GalleryPhoto {
  id: string;
  category: Exclude<GalleryCategory, 'alle'>;
  categoryLabel: string;
  src: string;
  alt: string;
  title: string;
  datePlace: string;
  caption: string;
  sourceLabel: string;
  sourceUrl?: string;
  objectPosition?: string;
}

export interface ExternalReference {
  title: string;
  subtitle: string;
  url: string;
}

export interface YoutubeEntry {
  id: string;
  kind: string;
  title: string;
  subtitle: string;
  url: string;
}

export interface CondolenceEntry {
  id: string;
  author: string;
  relation: string;
  date: string;
  message: string;
}

export interface UiCopy {
  pageTitle: string;
  brandWordmark: string;
  navAriaLabel: string;
  nav: {
    memorial: string;
    biography: string;
    works: string;
    gallery: string;
  };
  condolenceButton: string;
  condolenceOpenMobile: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
  langSwitchAria: string;
  hero: {
    kicker: string;
    years: string;
    headingTop: string;
    headingName: string;
    datesLine: string;
    quote: string;
    quoteAttribution: string;
    leadText: string;
    ctaBio: string;
    ctaGallery: string;
    portraitAlt: string;
    portraitTitle: string;
    portraitDatePlace: string;
    portraitCaptionModal: string;
    portraitAria: string;
    portraitCaptionMain: string;
    archiveLabel: string;
    viewLabel: string;
  };
  obituary: {
    kicker: string;
    lead: string;
    name: string;
    dates: string;
    paragraphs: string[];
    signature: string;
  };
  biography: {
    kicker: string;
    heading: string;
    introParagraph: string;
    figureAlt: string;
    figureFallback: string;
    figureCaption: string;
    overviewLabel: string;
    filterAria: string;
    tabs: ReadonlyArray<{ key: BiographyCategory; label: string }>;
  };
  works: {
    kicker: string;
    heading: string;
    description: string;
    isbnPrefix: string;
    excerptButton: string;
    acquireButton: string;
    additionalHeading: string;
    catalogEntryButton: string;
    youtubeKicker: string;
    youtubeHeading: string;
    youtubeDescription: string;
    youtubeChannelCta: string;
    playlistPrefix: string;
    playlistOpen: string;
    essaysHeading: string;
  };
  gallery: {
    kicker: string;
    heading: string;
    description: string;
    shareMemoryButton: string;
    countOf: (shown: number, total: number) => string;
    filterAria: string;
    tabs: ReadonlyArray<{ key: GalleryCategory; label: string }>;
    platePrefix: string;
    enlargeAria: (title: string) => string;
    viewLabel: string;
    referencesHeading: string;
    remembranceHeading: string;
    condolenceCount: (n: number) => string;
  };
  footer: {
    heading: string;
    datesPlace: string;
    condolence: string;
    impressum: string;
    privacy: string;
    summary: string;
    region: string;
  };
  modals: {
    closeLabel: string;
    fallbackImageSublabel: string;
    excerptKicker: (year: string, publisher: string) => string;
    acquireKicker: string;
    authorYearPrefix: string;
    publisherLabel: string;
    linksHeading: string;
    familyArchiveHeading: string;
    inquiryThanks: (name: string, title: string) => string;
    inquiryContactNote: string;
    inquiryNameLabel: string;
    inquiryNamePlaceholder: string;
    inquiryEmailLabel: string;
    inquiryEmailPlaceholder: string;
    inquiryNoteLabel: string;
    inquiryNotePlaceholder: string;
    inquirySubmit: string;
    inquiryEmailButton: string;
    inquiryMailSubject: (title: string, isbn: string) => string;
    photoOpenSource: string;
    condolenceKicker: string;
    condolenceTitle: string;
    condolenceThanks: string;
    condolenceBackButton: string;
    condolenceIntro: string;
    condolenceAuthorLabel: string;
    condolenceAuthorPlaceholder: string;
    condolenceRelationLabel: string;
    condolenceRelationPlaceholder: string;
    condolenceMessageLabel: string;
    condolenceMessagePlaceholder: string;
    condolenceDefaultRelation: string;
    condolenceCancel: string;
    condolenceSubmit: string;
    impressumKicker: string;
    impressumTitle: string;
    impressumOrg: string;
    impressumAddressTitle: string;
    impressumAddressLine1: string;
    impressumEmailLine: string;
    impressumCreditsLabel: string;
    impressumCreditsText: string;
    privacyKicker: string;
    privacyTitle: string;
    privacySubheading: string;
    privacyP1: string;
    privacyP2Title: string;
    privacyP2Text: string;
  };
}

export const PORTRAIT_IMAGE_SRC =
  '/assets/aistudio/Im_Alter_von_ca_75_65a81caa.jpeg';

export const SCHLOSS_REAL_IMAGE_SRC =
  '/assets/aistudio/In_Hohenholz_Interview_aa781385.jpeg';

const BIOGRAPHY_STATIONS_DE: BiographyStation[] = [
  {
    id: 'jugend-heidelberg-hamburg',
    period: '1940 – 1970',
    category: 'jurist',
    categoryLabel: 'Studium, Corps Suevia & Promotion',
    title:
      'Heidelberger Studienjahre (Corps Suevia), Tennis & Promotion in Hamburg',
    location: 'Heidelberg · Hamburg · Berlin',
    description:
      'Am 28. September 1940 geboren, verbrachte Heinrich Nikolaus Pfander prägende Studienjahre in Heidelberg – als aktives Mitglied der Heidelberger Schwaben im Corps Suevia Heidelberg (u. a. bei der traditionellen Corpskneipe „Zum Seppl“) – und trat im Turniertennis an (u. a. am 27. Juni 1966 gegen den späteren Meister Rode: 3:6, 7:5, 4:6). 1968 promovierte er an der Universität Hamburg zum Dr. iur.; seine Dissertation „Die Zusage im öffentlichen Recht“ erschien 1970 bei Duncker & Humblot in Berlin.',
  },
  {
    id: 'blackjack-counter',
    period: 'Ende 1960er',
    category: 'pionier',
    categoryLabel: 'Black-Jack-Pionier',
    title: 'Einer der ersten Black-Jack-Counter-Profis Deutschlands',
    location: 'Travemünde · Europäische Spielbanken',
    description:
      'Zu seinem abenteuerlichen Lebensweg gehört auch ein frühes mathematisch-strategisches Kapitel: Ende der 1960er Jahre war er einer der ersten – wenn nicht der erste – professionelle Black-Jack-Kartenzähler in Deutschland. Nach dem System aus Edward O. Thorps Klassiker „Beat the Dealer“ spielte er erfolgreich in der Spielbank Travemünde und weiteren Casinos, bis er auf der Blacklist landete.',
  },
  {
    id: 'deutsche-bank-ulrich',
    period: 'Frühe 1970er',
    category: 'jurist',
    categoryLabel: 'Bankwesen',
    title: 'Tätigkeit bei der Deutschen Bank unter Franz Heinrich Ulrich',
    location: 'Frankfurt am Main · Düsseldorf',
    description:
      'Nach dem rechtswissenschaftlichen Examen und der Promotion trat Dr. Nikolaus Pfander bei der Deutschen Bank ein und arbeitete dort unter dem damaligen Vorstandssprecher Franz Heinrich Ulrich – in einer prägenden Phase der deutschen Nachkriegswirtschaft und internationalen Finanzarchitektur.',
  },
  {
    id: 'gerling-herstatt',
    period: '1974 – 1975',
    category: 'jurist',
    categoryLabel: 'Wirtschaft & Krise',
    title: 'Generalbevollmächtigter von Hans Gerling in der Herstatt-Krise',
    location: 'Köln',
    description:
      'Auf dem Höhepunkt der bundesdeutschen Finanzkrise nach dem Zusammenbruch der Kölner Herstatt-Bank im Juni 1974 bewies Dr. Pfander als Generalbevollmächtigter von Hans Gerling kühlen Kopf und juristische Präzision in den komplexen Sanierungs- und Vergleichsverhandlungen rund um den Gerling-Konzern.',
  },
  {
    id: 'pfandersport-1976',
    period: 'Ab 1976',
    category: 'pionier',
    categoryLabel: 'Skateboard-Pionier',
    title: 'Gründer von Pfander Sport (Pfander Sport GmbH) in Hamburg',
    location: 'Hamburg',
    description:
      '1976 schlug der promovierte Jurist ein völlig neues Kapitel auf und gründete in Hamburg „Pfander Sport“ (Pfander Sport GmbH, HRB 20336). Als visionärer Skateboard-Pionier veranstaltete er bereits 1977 erste Wettbewerbe in Deutschland und machte das Unternehmen mit eigenen „Pfander Boards“ in den 1980er Jahren zu einem der wichtigsten Hardware-Importeure des Landes.',
  },
  {
    id: 'taiwan-taipeh',
    period: '1980 – 1984',
    category: 'pionier',
    categoryLabel: 'Taipeh & Familie',
    title: 'Einkauf in Taipeh, Taiwan & Familienjahre in Ostasien',
    location: 'Taipeh · Taiwan',
    description:
      'Von 1980 bis 1984 lebte Dr. Nikolaus Pfander gemeinsam mit seiner Ehefrau und den beiden Söhnen in Taipeh (Taiwan). Vor Ort baute er den direkten Einkauf und die Fertigung von Skateboards sowie weiteren Sport- und Freizeitartikeln „Made in Taiwan“ für den europäischen Markt auf.',
  },
  {
    id: 'schloss-hohenholz',
    period: 'Ab den 1990ern',
    category: 'hohenholz',
    categoryLabel: 'Schloss Hohenholz',
    title: 'Retter und Bewahrer von Gut & Schloss Hohenholz',
    location: 'Hohenholz · Gemeinde Krackow (Vorpommern)',
    description:
      'Nach der Wiedervereinigung verschrieb er sich mit Leidenschaft der Rettung der historischen Gutsanlage Hohenholz in Vorpommern. Als langjähriger Bewohner und Geschäftsführer der Gut Hohenholz Verwaltungs GmbH (bis 2024) bewahrte er das denkmalgeschützte Barockschloss samt Parkanlage – auch als Drehort für Filme wie „A Perception“ (2015) und „Verbindung“ (2021), in dem er selbst als Dr. von Scharrenberg mitwirkte.',
  },
  {
    id: 'literarisches-schaffen',
    period: '2005 – 2026',
    category: 'autor',
    categoryLabel: 'Autor, Videoessays & Abschied',
    title: 'Historische Romane, Sardan-Zyklus & Kanal „@Hautbaton“',
    location: 'Hohenholz · Vorpommern',
    description:
      'Zwischen 2005 und 2014 veröffentlichte er – als Nikolaus Pfander, Heinrich Nikolaus Pfander und unter dem Pseudonym Nicolai F. Brecht-Romanow – eine vielbändige Reihe historischer Romane und Studien rund um das Paris des 17. Jahrhunderts und die Figur des Sardan. Auf seinem YouTube-Kanal „@Hautbaton“ hielt er zudem eigene Lesungen (auf Deutsch und Englisch) sowie prägnante Videos zu Justiz, Bankwesen, Steuerrecht und Zeitgeschehen fest. Am 24. September 2026 schied er wenige Tage vor seinem 86. Geburtstag aus dem Leben.',
  },
];

const BIOGRAPHY_STATIONS_EN: BiographyStation[] = [
  {
    id: 'jugend-heidelberg-hamburg',
    period: '1940 – 1970',
    category: 'jurist',
    categoryLabel: 'Studies, Corps Suevia & Doctorate',
    title:
      'Heidelberg Years (Corps Suevia), Tennis & Doctorate in Hamburg',
    location: 'Heidelberg · Hamburg · Berlin',
    description:
      'Born on 28 September 1940, Heinrich Nikolaus Pfander spent formative university years in Heidelberg as an active member of Corps Suevia Heidelberg (“Heidelberger Schwaben,” including gatherings at the historic “Zum Seppl” tavern) and competed in tournament tennis (notably on 27 June 1966 against eventual champion Rode: 3–6, 7–5, 4–6). In 1968 he earned his doctorate in law (Dr. iur.) at the University of Hamburg; his dissertation “Die Zusage im öffentlichen Recht” was published in 1970 by Duncker & Humblot in Berlin.',
  },
  {
    id: 'blackjack-counter',
    period: 'Late 1960s',
    category: 'pionier',
    categoryLabel: 'Blackjack Pioneer',
    title: 'One of Germany’s First Professional Blackjack Card Counters',
    location: 'Travemünde · European Casinos',
    description:
      'His adventurous life also included an extraordinary early mathematical feat: in the late 1960s he became one of the very first—if not the first—professional Blackjack card counters in Germany. Applying the system from Edward O. Thorp’s landmark book “Beat the Dealer,” he played successfully at the Travemünde casino and other houses until ending up on the casino blacklist.',
  },
  {
    id: 'deutsche-bank-ulrich',
    period: 'Early 1970s',
    category: 'jurist',
    categoryLabel: 'Banking',
    title: 'Career at Deutsche Bank under Franz Heinrich Ulrich',
    location: 'Frankfurt am Main · Düsseldorf',
    description:
      'Following his legal examinations and doctorate, Dr. Nikolaus Pfander joined Deutsche Bank, working under then-CEO Franz Heinrich Ulrich during a pivotal era of West Germany’s post-war economy and international banking.',
  },
  {
    id: 'gerling-herstatt',
    period: '1974 – 1975',
    category: 'jurist',
    categoryLabel: 'Finance & Crisis Management',
    title: 'General Representative of Hans Gerling During the Herstatt Crisis',
    location: 'Cologne',
    description:
      'At the height of West Germany’s 1974 banking crisis following the collapse of Herstatt Bank in Cologne, Dr. Pfander served as General Representative (Generalbevollmächtigter) to Hans Gerling, keeping a cool head and bringing legal precision to the complex restructuring and settlement negotiations surrounding the Gerling Group.',
  },
  {
    id: 'pfandersport-1976',
    period: 'From 1976',
    category: 'pionier',
    categoryLabel: 'Skateboard Pioneer',
    title: 'Founder of Pfander Sport (Pfander Sport GmbH) in Hamburg',
    location: 'Hamburg',
    description:
      'In 1976, the doctor of law turned a bold new page and founded “Pfander Sport” (Pfander Sport GmbH, HRB 20336) in Hamburg. As a visionary German skateboarding pioneer, he organized early competitions as early as 1977 and built the company with its iconic “Pfander Boards” into one of Germany’s leading hardware importers of the 1980s.',
  },
  {
    id: 'taiwan-taipeh',
    period: '1980 – 1984',
    category: 'pionier',
    categoryLabel: 'Taipei & Family',
    title: 'Sourcing in Taipei, Taiwan & Family Years in East Asia',
    location: 'Taipei · Taiwan',
    description:
      'From 1980 to 1984, Dr. Nikolaus Pfander lived in Taipei, Taiwan, together with his wife and two sons, establishing direct sourcing and manufacturing of skateboards and sporting goods “Made in Taiwan” for the European market.',
  },
  {
    id: 'schloss-hohenholz',
    period: 'From the 1990s',
    category: 'hohenholz',
    categoryLabel: 'Schloss Hohenholz',
    title: 'Savior and Custodian of Hohenholz Manor & Estate',
    location: 'Hohenholz · Krackow (Western Pomerania)',
    description:
      'After German reunification, he dedicated himself passionately to rescuing the historic Hohenholz manor estate in Western Pomerania. As longtime resident and managing director of Gut Hohenholz Verwaltungs GmbH (until 2024), he preserved the listed Baroque manor and its grounds—also serving as a filming location for “A Perception” (2015) and “Verbindung” (2021), in which he appeared as Dr. von Scharrenberg.',
  },
  {
    id: 'literarisches-schaffen',
    period: '2005 – 2026',
    category: 'autor',
    categoryLabel: 'Author, Video Essays & Farewell',
    title: 'Historical Novels, the Sardan Cycle & YouTube Channel “@Hautbaton”',
    location: 'Hohenholz · Western Pomerania',
    description:
      'Between 2005 and 2014, writing as Nikolaus Pfander, Heinrich Nikolaus Pfander, and under the pen name Nicolai F. Brecht-Romanow, he published an expansive series of historical novels and studies centered on 17th-century Paris and the enigmatic Sardan. On his YouTube channel “@Hautbaton”, he recorded readings of his books in German and English alongside pointed essays on law, banking, taxation, and current affairs. He passed away on 24 September 2026, just days before his 86th birthday.',
  },
];

const LITERARY_WORKS_DE: BookWork[] = [
  {
    id: 'die-zusage',
    title: 'Die Zusage im öffentlichen Recht',
    subtitle:
      'Zugleich ein Beitrag zur Lehre von vorbeugendem Rechtsschutz und Vertrag, von Auskunft und Treu und Glauben im öffentlichen Recht',
    authorCredit: 'Nikolaus Pfander',
    year: '1970',
    publisher: 'Duncker & Humblot, Berlin',
    series:
      'Schriften zum Steuerrecht (SSR), Band 7 · Zugl. Diss. Univ. Hamburg 1968',
    pages: '305 Seiten · Broschur & E-Book',
    isbn: '978-3-428-02103-1',
    coverTheme: 'navy',
    motif: 'scales',
    summary:
      'Rechtswissenschaftliche Monografie über Bindungswirkung, Verlässlichkeit und Vertrauensschutz bei behördlichen Zusagen und Auskünften unter besonderer Berücksichtigung des Steuer-, Beamten- und Baurechts.',
    excerptChapter:
      'Thematische Einführung · Auskunft, Zusage und Treu und Glauben',
    excerptNote:
      'Zusammenfassende Einführung auf Basis der bibliografischen Dokumentation (der vollständige Text ist über Duncker & Humblot als Buch und E-Book verfügbar).',
    excerptParagraphs: [
      'Im Zentrum der Hamburger Dissertation von 1968 (erschienen 1970 in Berlin) steht die Frage, unter welchen Voraussetzungen sich der Bürger im modernen Verwaltungsstaat auf verbindliche Erklärungen und Auskünfte von Behörden verlassen darf.',
      'Nikolaus Pfander analysiert systematisch die Abgrenzung zwischen schlichter Auskunft, hoheitlichem Verwaltungsakt, öffentlich-rechtlichem Vertrag und verbindlicher Zusage – und entwickelt daraus einen Beitrag zur Dogmatik des vorbeugenden Rechtsschutzes.',
      'Anhand konkreter Fallgruppen aus dem Steuer-, Beamten- und Baurecht zeigt die Studie, wie der Grundsatz von Treu und Glauben die Rechtsposition des Einzelnen gegenüber der Verwaltung schützt. Das Werk findet bis heute in rechtsvergleichenden Arbeiten Beachtung.',
    ],
    links: [
      {
        label: 'Verlag Duncker & Humblot (Suche)',
        url: 'https://www.duncker-humblot.de/suche?q=9783428021031',
      },
      {
        label: 'Thalia / Buchhandel (ISBN)',
        url: 'https://www.thalia.de/suche?sq=9783428021031',
      },
      {
        label: 'Open Library Katalog',
        url: 'https://openlibrary.org/books/OL39358562M/Die_Zusage_Im_%C3%B6ffentlichen_Recht',
      },
    ],
    acquisitionNote:
      'Als gedruckte Ausgabe sowie als E-Book (PDF) direkt über den Wissenschaftsverlag Duncker & Humblot sowie über den Buchhandel (ISBN 978-3-428-02103-1) beziehbar.',
  },
  {
    id: 'sardan-discordia',
    title: 'Sardan – Discordia',
    subtitle: 'Erster Band der Sardan-Chronik',
    authorCredit: 'Nikolaus Pfander',
    year: '2006',
    publisher: 'Lulu.com',
    pages: '656 Seiten (Erstausgabe Band I 2005: 447 Seiten)',
    isbn: '978-1-4116-8451-5',
    coverSrc: '/src/assets/images/real/cover_sardan_discordia.jpg',
    coverTheme: 'anthracite',
    motif: 'quill',
    summary:
      'Auf dem Dachboden eines norddeutschen Tankers entdeckt „P.“ ein unbekanntes Medaillon sowie alte Handschriften über den Abenteurer Sardan aus dem Languedoc und eine jahrtausendealte Fehde zwischen Bettlern, Schwertkämpfern und Dieben im Paris des 17. Jahrhunderts.',
    excerptChapter: 'Beginn & Klappentext der Originalausgabe (2006)',
    excerptNote:
      'Mit dem dokumentierten ersten Satz des Buches aus der Open-Library-Archivierung sowie der originalen Verlagsbeschreibung.',
    excerptParagraphs: [
      '„Wer hat gesagt, niemand sei eine Insel?“ — Mit dieser Frage eröffnet Nikolaus Pfander seinen umfangreichen, vielschichtigen Roman „Sardan – Discordia“.',
      'Die Rahmenhandlung setzt in Norddeutschland ein: Im Dachboden eines alten Streifentankers stößt „P.“ auf ein rätselhaftes Medaillon und vergilbte Handschriften. Sie führen zurück ins Paris des 17. Jahrhunderts, in die Welt des Abenteurers Sardan aus dem Languedoc.',
      'Schritt für Schritt entwirren die Aufzeichnungen eine verborgene, jahrtausendealte Fehde zwischen Bettlern, Schwertkämpfern und „Voleurs“, durch die zahlreiche ungelöste Affären und Untergrundbewegungen am Hofe des Sonnenkönigs in ein neues Licht rücken.',
    ],
    links: [
      {
        label: 'YouTube-Lesung (Playlist @Hautbaton)',
        url: 'https://www.youtube.com/playlist?list=PLE027B125D642FD23',
      },
      {
        label: 'Open Library Eintrag & Metadaten',
        url: 'https://openlibrary.org/books/OL11710549M/Sardan_-_Discordia',
      },
      {
        label: 'Medimops (Gebrauchtangebot prüfen)',
        url: 'https://www.medimops.de/produkte-C0/?fcIsSearch=1&searchparam=9781411684515',
      },
      {
        label: 'ZVAB / Antiquariatssuche',
        url: 'https://www.zvab.com/servlet/SearchResults?isbn=9781411684515',
      },
    ],
    acquisitionNote:
      'Ursprünglich über Lulu.com erschienen (ISBN 978-1-4116-8451-5 / Band I: 978-1-4116-6058-8). Antiquarisch und im Secondhand-Buchhandel über ZVAB, AbeBooks und Medimops auffindbar.',
  },
  {
    id: 'cronica-sardani',
    title: 'Cronica Sardani – Roux De Marcilly',
    subtitle: 'Historische Studie und Erzählung um die Verschwörung von 1668/69',
    authorCredit: 'Nikolaus Pfander',
    year: '2005',
    publisher: 'Lulu.com',
    pages: '420 Seiten',
    isbn: '978-1-4116-3508-1',
    coverSrc: '/src/assets/images/real/cover_cronica_sardani.jpg',
    coverTheme: 'ivory',
    motif: 'manor',
    summary:
      'Literarisch-historische Spurensuche über den Hugenotten und Diplomaten Claude Roux de Marcilly, der 1668–1669 ein europäisches Bündnis gegen Ludwig XIV. schmiedete, aus der Schweiz entführt und in Paris hingerichtet wurde.',
    excerptChapter: 'Historischer Hintergrund · Die Affäre Roux de Marcilly',
    excerptNote:
      'Inhaltliche Übersicht zu dem 2005 im Lulu-Verlag erschienenen 420-Seiten-Band (ISBN 978-1-4116-3508-1).',
    excerptParagraphs: [
      'Im Mittelpunkt der „Cronica Sardani“ steht die historische Gestalt des Claude Roux de Marcilly aus Nîmes, der in den Jahren 1668 und 1669 versuchte, einen europäischen Widerstand gegen die Expansionspolitik Ludwigs XIV. zu koordinieren.',
      'Nach seiner Entführung auf Schweizer Boden und der Inhaftierung in der Bastille wurde Roux de Marcilly im Juni 1669 in Paris hingerichtet. Seine Verbindungen zu europäischen Höfen und geheimen Zirkeln im Languedoc blieben lange rätselhaft.',
      'Nikolaus Pfander verknüpft die historischen Dokumente der Affäre mit literarischen Motiven um geheime Doppelagenten, die Legende des Mannes mit der eisernen Maske und die Vorgeschichte des rätselhaften Sardan.',
    ],
    links: [
      {
        label: 'Open Library Eintrag',
        url: 'https://openlibrary.org/books/OL11690543M/Cronica_Sardani_-_Roux_De_Marcilly',
      },
      {
        label: 'ZVAB Suche (ISBN 9781411635081)',
        url: 'https://www.zvab.com/servlet/SearchResults?isbn=9781411635081',
      },
      {
        label: 'AbeBooks Suche',
        url: 'https://www.abebooks.de/servlet/SearchResults?isbn=9781411635081',
      },
    ],
    acquisitionNote:
      '2005 bei Lulu.com erschienen (ISBN 978-1-4116-3508-1 / ISBN-10: 1411635086). Über antiquarische Plattformen (ZVAB, AbeBooks) sowie Bibliotheksverbünde recherchierbar.',
  },
  {
    id: 'grand-coesre-secret',
    title: "Grand Coesre's Secret – Teil I & II",
    subtitle: 'Die verborgene Welt des Pariser Cour des Miracles',
    authorCredit: 'Nikolaus Pfander',
    year: '2008 / 2009',
    publisher: 'Lulu Press, Inc.',
    pages: 'Zweiteilige Ausgabe',
    isbn: '978-1-4092-4917-7 (Teil I) · 978-1-4092-9495-5 (Teil II)',
    coverTheme: 'navy',
    motif: 'manor',
    summary:
      'Fortführung des Sardan-Zyklus um das historische Amt des „Grand Coësre“, des legendären Königs der Bettler und Außenseiter im alten Paris, und dessen Verflechtung mit den Machtkämpfen am Hof.',
    excerptChapter: 'Zum Motiv des Grand Coësre',
    excerptNote:
      'Redaktionelle Inhaltsübersicht zu Teil I (2008) und Teil II (2009).',
    excerptParagraphs: [
      'In der Überlieferung des alten Paris bezeichnete der Titel „Grand Coësre“ das verborgene Oberhaupt jener Gegenwelt, die sich im sogenannten Cour des Miracles jenseits der offiziellen Ordnung organisierte.',
      'Nikolaus Pfander greift diese kulturgeschichtliche Figur in seinem zweibändigen Werk auf und verwebt sie mit den politischen Intrigen um Ludwig XIV., François de Vendôme (Duc de Beaufort) und verborgene dynastische Fragen.',
    ],
    links: [
      {
        label: 'YouTube-Lesung (Playlist @Hautbaton)',
        url: 'https://www.youtube.com/playlist?list=PL1EF7F699A075209E',
      },
      {
        label: 'Open Library · Teil I',
        url: 'https://openlibrary.org/works/OL34211291W',
      },
      {
        label: 'Open Library · Teil II',
        url: 'https://openlibrary.org/works/OL28987161W',
      },
      {
        label: 'ZVAB Suche (Teil I)',
        url: 'https://www.zvab.com/servlet/SearchResults?isbn=9781409249177',
      },
    ],
    acquisitionNote:
      'Erschienen bei Lulu Press (Teil I: ISBN 978-1-4092-4917-7; Teil II: ISBN 978-1-4092-9495-5). Über Lulu-Archive, Bookscape und Antiquariate abrufbar.',
  },
  {
    id: 'masque-de-fer',
    title: 'Masque de Fer – Face aux Louvois',
    subtitle: 'Das Rätsel der Eisernen Maske im Schatten der Minister Louvois',
    authorCredit: 'Heinrich Nikolaus Pfander',
    year: '2009',
    publisher: 'Lulu Press, Inc.',
    pages: '214 Seiten',
    isbn: '978-1-4092-9162-6',
    coverTheme: 'anthracite',
    motif: 'quill',
    summary:
      'Deutschsprachige Untersuchung und Erzählung über den berühmtesten Staatsgefangenen Frankreichs und die Schlüsselrolle von Kriegsminister François-Michel Le Tellier, Marquis de Louvois.',
    excerptChapter: 'Hintergrund · Staatsgeheimnis unter Ludwig XIV.',
    excerptNote:
      'Bibliografische Einführung zum 214-seitigen Werk von 2009 (ISBN 978-1-4092-9162-6).',
    excerptParagraphs: [
      'Kaum ein Staatsgeheimnis des siebzehnten Jahrhunderts hat die historische Forschung und Literatur nachhaltiger beschäftigt als die Identität des Gefangenen mit der eisernen Maske, der jahrzehntelang unter strengster Bewachung in Pignerol und der Bastille festgehalten wurde.',
      'Unter seinem vollständigen Namen Heinrich Nikolaus Pfander richtet der Autor den Blick auf die Korrespondenzen und Machtinstrumente der Ministerfamilie Louvois und verknüpft archivalische Indizien mit dem großen Pariser Erzählkosmos seiner übrigen Schriften.',
    ],
    links: [
      {
        label: 'Open Library Eintrag',
        url: 'https://openlibrary.org/books/OL49718000M/Masque_de_Fer_-_Face_Aux_Louvois',
      },
      {
        label: 'ZVAB Suche (ISBN 9781409291626)',
        url: 'https://www.zvab.com/servlet/SearchResults?isbn=9781409291626',
      },
    ],
    acquisitionNote:
      'Veröffentlicht 2009 bei Lulu Press (ISBN 978-1-4092-9162-6), im Buch- und Antiquariatshandel gelistet.',
  },
  {
    id: 'sardan-adventurer',
    title: 'Sardan the Adventurer · Part 1',
    subtitle: 'Excape to Aunt Mary',
    authorCredit: 'Nicolai F. Brecht-Romanow (Pseudonym)',
    year: '2014',
    publisher: 'CreateSpace Independent Publishing Platform',
    pages: '42 Seiten · Englischsprachige Ausgabe',
    isbn: '978-1-5009-4066-9',
    coverTheme: 'ivory',
    motif: 'quill',
    summary:
      'Unter dem Pseudonym Nicolai F. Brecht-Romanow erzählte Abenteuerepisode um die historische Hypothese, dass der bei Candia (1669) verschollene Admiral Duc de Beaufort überlebt habe und heimlich nach Paris zurückgekehrt sei.',
    excerptChapter: 'Zum historischen Ausgangspunkt (Candia 1669)',
    excerptNote:
      'Zusammenfassung der englischsprachigen CreateSpace-Ausgabe von 2014.',
    excerptParagraphs: [
      'Im Sommer 1669 verschwand François de Vendôme, Duc de Beaufort – gefeierter Fechtmeister, Frondeur und Admiral – während der Kämpfe um Candia spurlos; sein Leichnam wurde nie gefunden.',
      'In dieser schmalen, unter seinem literarischen Pseudonym Nicolai F. Brecht-Romanow veröffentlichten Erzählung spinnt Nikolaus Pfander den Faden weiter: Was wäre, wenn der verschollene Herzog überlebt hätte und im Verborgenen nach Frankreich zurückgekehrt wäre?',
    ],
    links: [
      {
        label: 'Open Library Eintrag',
        url: 'https://openlibrary.org/books/OL56410449M/Sardan_the_Adventurer_Part_1',
      },
      {
        label: 'AbeBooks Suche (ISBN 9781500940669)',
        url: 'https://www.abebooks.de/servlet/SearchResults?isbn=9781500940669',
      },
    ],
    acquisitionNote:
      '2014 erschienen bei CreateSpace (ISBN 978-1-5009-4066-9 / ISBN-10: 1500940666). Über AbeBooks und internationale Antiquariate recherchierbar.',
  },
];

const LITERARY_WORKS_EN: BookWork[] = [
  {
    id: 'die-zusage',
    title: 'Die Zusage im öffentlichen Recht',
    subtitle:
      'A Contribution to Preventive Legal Protection, Contracts, Information, and Good Faith in Public Law (German Edition)',
    authorCredit: 'Nikolaus Pfander',
    year: '1970',
    publisher: 'Duncker & Humblot, Berlin',
    series:
      'Schriften zum Steuerrecht (SSR), Vol. 7 · Univ. of Hamburg Dissertation (1968)',
    pages: '305 pages · Paperback & E-Book',
    isbn: '978-3-428-02103-1',
    coverTheme: 'navy',
    motif: 'scales',
    summary:
      'Legal monograph examining binding force, reliability, and legitimate expectations in official assurances and inquiries by public authorities, with particular focus on tax, civil-service, and building law.',
    excerptChapter:
      'Thematic Overview · Official Information, Assurances, and Good Faith',
    excerptNote:
      'Editorial summary based on bibliographic records (the complete German text is available via Duncker & Humblot in print and e-book formats).',
    excerptParagraphs: [
      'At the heart of the 1968 Hamburg doctoral thesis (published in Berlin in 1970) lies the question of when citizens in a modern administrative state may legally rely upon binding assurances and statements given by public authorities.',
      'Nikolaus Pfander systematically distinguishes between informal information, formal administrative acts, public-law contracts, and binding assurances—developing a foundational contribution to the doctrine of preventive legal protection.',
      'Drawing on concrete case studies from tax, civil-service, and construction law, the study demonstrates how the principle of good faith protects individual rights against administrative inconsistency. It remains cited in legal scholarship today.',
    ],
    links: [
      {
        label: 'Duncker & Humblot Publisher Search',
        url: 'https://www.duncker-humblot.de/suche?q=9783428021031',
      },
      {
        label: 'Thalia / Bookstore Search (ISBN)',
        url: 'https://www.thalia.de/suche?sq=9783428021031',
      },
      {
        label: 'Open Library Catalog Entry',
        url: 'https://openlibrary.org/books/OL39358562M/Die_Zusage_Im_%C3%B6ffentlichen_Recht',
      },
    ],
    acquisitionNote:
      'Available in print and e-book (PDF) via academic publisher Duncker & Humblot as well as bookstores (ISBN 978-3-428-02103-1).',
  },
  {
    id: 'sardan-discordia',
    title: 'Sardan – Discordia',
    subtitle: 'First Volume of the Sardan Chronicle (German Edition)',
    authorCredit: 'Nikolaus Pfander',
    year: '2006',
    publisher: 'Lulu.com',
    pages: '656 pages (First Edition Vol. I 2005: 447 pages)',
    isbn: '978-1-4116-8451-5',
    coverSrc: '/src/assets/images/real/cover_sardan_discordia.jpg',
    coverTheme: 'anthracite',
    motif: 'quill',
    summary:
      'In the attic of a North German tanker, “P.” uncovers an unknown medallion and old manuscripts detailing the adventurer Sardan of Languedoc and an age-old feud among beggars, swordsmen, and thieves in 17th-century Paris.',
    excerptChapter: 'Opening & Synopsis of the Original Edition (2006)',
    excerptNote:
      'Featuring the documented opening sentence archived in Open Library together with the publisher’s original synopsis.',
    excerptParagraphs: [
      '“Wer hat gesagt, niemand sei eine Insel?” (“Who said no man is an island?”) — With this question, Nikolaus Pfander opens his sweeping, multi-layered novel “Sardan – Discordia”.',
      'The framing narrative begins in Northern Germany: in the attic of an old tanker, “P.” comes across an enigmatic medallion and yellowed manuscripts that lead back to 17th-century Paris and the adventurer Sardan from Languedoc.',
      'Step by step, the chronicles unravel a hidden, millennia-old rivalry between beggars, duelists, and “Voleurs,” casting unsolved intrigues and underground movements at the court of the Sun King in an unexpected new light.',
    ],
    links: [
      {
        label: 'YouTube Readings (Playlist @Hautbaton)',
        url: 'https://www.youtube.com/playlist?list=PLE027B125D642FD23',
      },
      {
        label: 'Open Library Entry & Metadata',
        url: 'https://openlibrary.org/books/OL11710549M/Sardan_-_Discordia',
      },
      {
        label: 'Medimops (Used Copy Search)',
        url: 'https://www.medimops.de/produkte-C0/?fcIsSearch=1&searchparam=9781411684515',
      },
      {
        label: 'ZVAB / Antiquarian Search',
        url: 'https://www.zvab.com/servlet/SearchResults?isbn=9781411684515',
      },
    ],
    acquisitionNote:
      'Originally published via Lulu.com (ISBN 978-1-4116-8451-5 / Vol. I: 978-1-4116-6058-8). Searchable secondhand via ZVAB, AbeBooks, and Medimops.',
  },
  {
    id: 'cronica-sardani',
    title: 'Cronica Sardani – Roux De Marcilly',
    subtitle: 'Historical Study & Narrative on the Conspiracy of 1668/69',
    authorCredit: 'Nikolaus Pfander',
    year: '2005',
    publisher: 'Lulu.com',
    pages: '420 pages',
    isbn: '978-1-4116-3508-1',
    coverSrc: '/src/assets/images/real/cover_cronica_sardani.jpg',
    coverTheme: 'ivory',
    motif: 'manor',
    summary:
      'A literary-historical investigation into the Huguenot diplomat Claude Roux de Marcilly, who forged a European alliance against Louis XIV in 1668–1669, was abducted from Switzerland, and was executed in Paris.',
    excerptChapter: 'Historical Context · The Roux de Marcilly Affair',
    excerptNote:
      'Content overview of the 420-page volume published by Lulu in 2005 (ISBN 978-1-4116-3508-1).',
    excerptParagraphs: [
      'At the center of “Cronica Sardani” stands the historical figure Claude Roux de Marcilly of Nîmes, who in 1668 and 1669 sought to organize European resistance against the expansionist ambitions of Louis XIV.',
      'Following his abduction on Swiss soil and imprisonment in the Bastille, Roux de Marcilly was executed in Paris in June 1669. His ties to European courts and clandestine circles in Languedoc remained shrouded in mystery.',
      'Nikolaus Pfander weaves documentary evidence of the affair together with literary threads surrounding double agents, the legend of the Man in the Iron Mask, and the origins of the elusive Sardan.',
    ],
    links: [
      {
        label: 'Open Library Entry',
        url: 'https://openlibrary.org/books/OL11690543M/Cronica_Sardani_-_Roux_De_Marcilly',
      },
      {
        label: 'ZVAB Search (ISBN 9781411635081)',
        url: 'https://www.zvab.com/servlet/SearchResults?isbn=9781411635081',
      },
      {
        label: 'AbeBooks Search',
        url: 'https://www.abebooks.de/servlet/SearchResults?isbn=9781411635081',
      },
    ],
    acquisitionNote:
      'Published in 2005 via Lulu.com (ISBN 978-1-4116-3508-1 / ISBN-10: 1411635086). Available through antiquarian booksellers (ZVAB, AbeBooks) and library catalogs.',
  },
  {
    id: 'grand-coesre-secret',
    title: "Grand Coesre's Secret – Part I & II",
    subtitle: 'The Hidden World of the Parisian Cour des Miracles',
    authorCredit: 'Nikolaus Pfander',
    year: '2008 / 2009',
    publisher: 'Lulu Press, Inc.',
    pages: 'Two-Volume Edition',
    isbn: '978-1-4092-4917-7 (Part I) · 978-1-4092-9495-5 (Part II)',
    coverTheme: 'navy',
    motif: 'manor',
    summary:
      'Continuation of the Sardan cycle exploring the historic office of the “Grand Coësre,” legendary king of beggars and outsiders in old Paris, and its entanglement with court power struggles.',
    excerptChapter: 'On the Motif of the Grand Coësre',
    excerptNote:
      'Editorial content overview for Part I (2008) and Part II (2009).',
    excerptParagraphs: [
      'In old Parisian lore, the title “Grand Coësre” designated the clandestine ruler of a counter-society organized inside the Cour des Miracles beyond official law.',
      'In this two-part work, Nikolaus Pfander brings that cultural-historical figure to life and intertwines it with the political intrigues surrounding Louis XIV, François de Vendôme (Duc de Beaufort), and hidden dynastic questions.',
    ],
    links: [
      {
        label: 'YouTube Readings (Playlist @Hautbaton)',
        url: 'https://www.youtube.com/playlist?list=PL1EF7F699A075209E',
      },
      {
        label: 'Open Library · Part I',
        url: 'https://openlibrary.org/works/OL34211291W',
      },
      {
        label: 'Open Library · Part II',
        url: 'https://openlibrary.org/works/OL28987161W',
      },
      {
        label: 'ZVAB Search (Part I)',
        url: 'https://www.zvab.com/servlet/SearchResults?isbn=9781409249177',
      },
    ],
    acquisitionNote:
      'Published by Lulu Press (Part I: ISBN 978-1-4092-4917-7; Part II: ISBN 978-1-4092-9495-5). Searchable through Lulu archives and antiquarian booksellers.',
  },
  {
    id: 'masque-de-fer',
    title: 'Masque de Fer – Face aux Louvois',
    subtitle: 'The Enigma of the Iron Mask Under Minister Louvois',
    authorCredit: 'Heinrich Nikolaus Pfander',
    year: '2009',
    publisher: 'Lulu Press, Inc.',
    pages: '214 pages',
    isbn: '978-1-4092-9162-6',
    coverTheme: 'anthracite',
    motif: 'quill',
    summary:
      'German-language inquiry and narrative exploring France’s most famous state prisoner and the pivotal role of War Minister François-Michel Le Tellier, Marquis de Louvois.',
    excerptChapter: 'Background · A State Secret Under Louis XIV',
    excerptNote:
      'Bibliographic introduction to the 214-page volume of 2009 (ISBN 978-1-4092-9162-6).',
    excerptParagraphs: [
      'Few state secrets of the seventeenth century have captivated historians and writers as enduringly as the identity of the prisoner in the iron mask, held for decades under strict guard in Pignerol and the Bastille.',
      'Publishing under his full name Heinrich Nikolaus Pfander, the author examines the correspondence and power apparatus of the Louvois ministry, connecting archival clues to the broader Parisian narrative universe of his cycle.',
    ],
    links: [
      {
        label: 'Open Library Entry',
        url: 'https://openlibrary.org/books/OL49718000M/Masque_de_Fer_-_Face_Aux_Louvois',
      },
      {
        label: 'ZVAB Search (ISBN 9781409291626)',
        url: 'https://www.zvab.com/servlet/SearchResults?isbn=9781409291626',
      },
    ],
    acquisitionNote:
      'Published in 2009 by Lulu Press (ISBN 978-1-4092-9162-6); listed in bibliographic and antiquarian book catalogs.',
  },
  {
    id: 'sardan-adventurer',
    title: 'Sardan the Adventurer · Part 1',
    subtitle: 'Excape to Aunt Mary',
    authorCredit: 'Nicolai F. Brecht-Romanow (Pen Name)',
    year: '2014',
    publisher: 'CreateSpace Independent Publishing Platform',
    pages: '42 pages · English Edition',
    isbn: '978-1-5009-4066-9',
    coverTheme: 'ivory',
    motif: 'quill',
    summary:
      'Published in English under the pen name Nicolai F. Brecht-Romanow, an adventure episode around the historical hypothesis that Admiral Duc de Beaufort—missing at Candia in 1669—survived and secretly returned to Paris.',
    excerptChapter: 'Historical Premise (Candia 1669)',
    excerptNote:
      'Overview of the English-language CreateSpace edition from 2014.',
    excerptParagraphs: [
      'In the summer of 1669, François de Vendôme, Duc de Beaufort—celebrated swordsman, Frondeur, and admiral—vanished without a trace during the siege of Candia; his body was never recovered.',
      'In this concise volume written under his literary pseudonym Nicolai F. Brecht-Romanow, Nikolaus Pfander pursues the intriguing premise: what if the missing duke had survived and returned incognito to France?',
    ],
    links: [
      {
        label: 'Open Library Entry',
        url: 'https://openlibrary.org/books/OL56410449M/Sardan_the_Adventurer_Part_1',
      },
      {
        label: 'AbeBooks Search (ISBN 9781500940669)',
        url: 'https://www.abebooks.de/servlet/SearchResults?isbn=9781500940669',
      },
    ],
    acquisitionNote:
      'Published in 2014 via CreateSpace (ISBN 978-1-5009-4066-9 / ISBN-10: 1500940666). Searchable on AbeBooks and international antiquarian platforms.',
  },
];

const ADDITIONAL_WORKS_DE: AdditionalWork[] = [
  {
    title: 'Louis-Gate Sardan – Erster Teil: Die versuchte Entführung',
    authorCredit: 'Nikolaus Pfander',
    year: '2009',
    publisher: 'Lulu Press, Inc.',
    isbn: '978-1-4092-9299-9',
    url: 'https://openlibrary.org/works/OL28987143W',
  },
  {
    title: 'Format-Theorie',
    authorCredit: 'Heinrich Nikolaus Pfander',
    year: '2010',
    publisher: 'Lulu Press, Inc.',
    pages: '159 Seiten',
    isbn: '978-1-4461-8608-4',
    url: 'https://openlibrary.org/works/OL29004302W',
  },
];

const ADDITIONAL_WORKS_EN: AdditionalWork[] = [
  {
    title: 'Louis-Gate Sardan – Erster Teil: Die versuchte Entführung',
    authorCredit: 'Nikolaus Pfander',
    year: '2009',
    publisher: 'Lulu Press, Inc.',
    isbn: '978-1-4092-9299-9',
    url: 'https://openlibrary.org/works/OL28987143W',
  },
  {
    title: 'Format-Theorie',
    authorCredit: 'Heinrich Nikolaus Pfander',
    year: '2010',
    publisher: 'Lulu Press, Inc.',
    pages: '159 pages',
    isbn: '978-1-4461-8608-4',
    url: 'https://openlibrary.org/works/OL29004302W',
  },
];

const GALLERY_PHOTOS_DE: GalleryPhoto[] = [
  {
    id: 'hohenholz-interview',
    category: 'hohenholz',
    categoryLabel: 'Schloss Hohenholz',
    src: '/assets/aistudio/In_Hohenholz_Interview_aa781385.jpeg',
    alt: 'Dr. iur. Heinrich Nikolaus Pfander mit Sommerhut vor der barocken Fassade von Schloss Hohenholz',
    title: 'Vor Schloss Hohenholz (Interview)',
    datePlace: 'Hohenholz · Vorpommern',
    caption:
      'Dr. Nikolaus Pfander vor der barocken Hauptfassade des Neuen Schlosses Hohenholz – jenes historischen Gutssitzes, dessen Rettung und Erhalt sein Alterswerk prägte.',
    sourceLabel: 'Familienarchiv Pfander',
    objectPosition: 'object-[65%_25%]',
  },
  {
    id: 'hohenholz-portal',
    category: 'hohenholz',
    categoryLabel: 'Schloss Hohenholz',
    src: '/assets/aistudio/In_Hohenholz_c10cebfd.jpeg',
    alt: 'Dr. Nikolaus Pfander im braunen Cordjackett vor dem historischen Rundbogenportal in Hohenholz',
    title: 'Am Portal von Schloss Hohenholz',
    datePlace: 'Hohenholz · Vorpommern',
    caption:
      'Vor dem alten Backstein- und Putzportal der Gutsanlage Hohenholz – in jenen Jahren Heimat, Schreibort und Kulisse für Dokumentationen und Filmprojekte.',
    sourceLabel: 'Familienarchiv Pfander',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'pfandersport-hamburg',
    category: 'pionier',
    categoryLabel: 'Pfander Sport',
    src: '/assets/aistudio/Pfandersport_4cc0b72e.jpeg',
    alt: 'Historische Schwarzweißaufnahme einer frühen Pfander-Sport-Skateboard-Vorführung in den späten 1970er Jahren',
    title: 'Pfander Sport · Skateboard-Pionierzeit',
    datePlace: 'Hamburg · Späte 1970er Jahre',
    caption:
      'Historische Aufnahme aus der Gründerzeit von „Pfander Sport“: eine der ersten Skateboard-Demonstrationen und Wettbewerbe im Deutschland der späten 1970er Jahre.',
    sourceLabel: 'Familienarchiv Pfander',
    objectPosition: 'object-center',
  },
  {
    id: 'familie-taiwan',
    category: 'familie',
    categoryLabel: 'Familie & Taiwan',
    src: '/assets/aistudio/Familie_in_Taiwan_7706a815.jpeg',
    alt: 'Familienporträt von Dr. Nikolaus Pfander mit seiner Ehefrau und seinen beiden Söhnen während der Jahre in Taiwan',
    title: 'Familienporträt in Taiwan',
    datePlace: 'Taipeh, Taiwan · 1980 – 1984',
    caption:
      'Gemeinsames Familienporträt aus den Jahren in Taipeh, in denen Dr. Pfander vor Ort den Einkauf und die Fertigung für Pfander Sport aufbaute.',
    sourceLabel: 'Familienarchiv Pfander',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'portrait-gelb',
    category: 'familie',
    categoryLabel: 'Familie & Porträts',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_07.10.46_063ba17a.jpeg',
    alt: 'Spätes Porträt von Dr. Heinrich Nikolaus Pfander lächelnd im senfgelben Pullover',
    title: 'Lächeln im Kreis der Familie',
    datePlace: 'Familienaufnahme · Späte Jahre',
    caption:
      'Unverstellte, herzliche Aufnahme aus dem Familienkreis, die seinen wachen Blick und sein lebenslanges Lachen festhält.',
    sourceLabel: 'Familienarchiv Pfander',
    objectPosition: 'object-top',
  },
  {
    id: 'hochzeit-pfander',
    category: 'familie',
    categoryLabel: 'Familie & Porträts',
    src: '/assets/aistudio/Hochzeit_b6aea0dc.jpeg',
    alt: 'Hochzeitsfoto von Nikolaus Pfander und seiner Ehefrau im Freien mit Maiglöckchen-Strauß',
    title: 'Tag der Hochzeit',
    datePlace: '1970er Jahre · Familienalbum',
    caption:
      'Das Brautpaar im Frühling – eine Erinnerung an den gemeinsamen Lebensweg, der über Hamburg und Taipeh bis nach Vorpommern führte.',
    sourceLabel: 'Familienarchiv Pfander',
    objectPosition: 'object-[50%_22%]',
  },
  {
    id: 'hansapark-ausflug',
    category: 'familie',
    categoryLabel: 'Familie & Porträts',
    src: '/assets/aistudio/Hansapark_69b280e6.jpg',
    alt: 'Nikolaus Pfander in Lederjacke auf der Wildwasserbahn im Hansaland (Hansa-Park) mit seinen Söhnen',
    title: 'Familienausflug im Hansaland',
    datePlace: 'Sierksdorf (Ostsee) · 1980er Jahre',
    caption:
      'Unbeschwerter Vater-Söhne-Moment auf der Wildwasserbahn im damaligen Hansaland – Tatkraft und Lebensfreude jenseits von Schreibtisch und Geschäft.',
    sourceLabel: 'Familienarchiv Pfander',
    objectPosition: 'object-center',
  },
  {
    id: 'portrait-pfeife',
    category: 'studium',
    categoryLabel: 'Jugend & Studium',
    src: '/assets/aistudio/mit_Pfeife_4ebed76e.jpeg',
    alt: 'Klassisches Schwarzweiß-Porträt des jungen Nikolaus Pfander mit Tweed-Sakko und Pfeife',
    title: 'Porträt mit Pfeife',
    datePlace: 'Späte 1960er / frühe 1970er Jahre',
    caption:
      'Charaktervolle Schwarzweiß-Aufnahme des jungen Juristen und Doktoranden – verschmitzter Blick, Tweed-Sakko und Pfeife.',
    sourceLabel: 'Familienarchiv Pfander',
    objectPosition: 'object-top',
  },
  {
    id: 'corpskneipe-seppl',
    category: 'studium',
    categoryLabel: 'Jugend & Studium',
    src: '/assets/aistudio/Corpskneipe_1__df92ae0f.jpeg',
    alt: 'Studentenfoto von Nikolaus Pfander in Pekesche und Mütze des Corps Suevia Heidelberg in der Gaststätte Zum Seppl',
    title: 'Corps Suevia Heidelberg („Zum Seppl“)',
    datePlace: 'Heidelberg · Frühe 1960er Jahre',
    caption:
      'Als Aktiver bei den Heidelberger Schwaben (Corps Suevia Heidelberg) während einer Corpskneipe in der legendären Studentenkneipe „Zum Seppl“.',
    sourceLabel: 'Familienarchiv Pfander',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'mit-bruder',
    category: 'studium',
    categoryLabel: 'Jugend & Studium',
    src: '/assets/aistudio/Mit_Bruder_e760a453.jpeg',
    alt: 'Nikolaus Pfander im Dreiteiler lachend mit seinem Bruder und Freunden im Freien',
    title: 'Mit seinem Bruder und Freunden',
    datePlace: 'Familienarchiv · 1960er/1970er Jahre',
    caption:
      'Lebhafte Runde im Freien mit seinem Bruder und Weggefährten – geprägt von Esprit, Humor und geistigem Austausch.',
    sourceLabel: 'Familienarchiv Pfander',
    objectPosition: 'object-[50%_18%]',
  },
  {
    id: 'tennis-1966',
    category: 'studium',
    categoryLabel: 'Jugend & Studium',
    src: '/assets/aistudio/Tennis_777cef3e.jpeg',
    alt: 'Zeitungsausschnitt vom 27. Juni 1966: Nicolaus Pfander beim Tennisspiel mit handschriftlichem Ergebnis 3:6, 7:5, 4:6',
    title: 'Turniertennis · „Großer Widerstand“',
    datePlace: 'Zeitungsbericht vom 27. Juni 1966',
    caption:
      '„Nicolaus Pfander leistete dem späteren Meister Rode großen Widerstand“ (handschriftlich vermerktes Ergebnis: 3:6, 7:5, 4:6) – sportlicher Ehrgeiz und Kampfgeist in jungen Jahren.',
    sourceLabel: 'Zeitungsarchiv / Familienalbum (1966)',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'schloss-hohenholz-sommer',
    category: 'hohenholz',
    categoryLabel: 'Schloss Hohenholz',
    src: '/src/assets/images/real/schloss_hohenholz_sommer.jpg',
    alt: 'Schloss Hohenholz im Sommer mit alten Parkbäumen und Veranda (Dreharbeiten Verbindung)',
    title: 'Schloss Hohenholz – Park- & Sommeransicht',
    datePlace: 'Hohenholz (Krackow) · Sommeransicht',
    caption:
      'Das Herrenhaus Hohenholz im vollen Sommerlicht während der Dreharbeiten auf dem Familiengut – Aufnahme der Fassade und der großen Parkeiche.',
    sourceLabel: 'Archiv Pfander Film / Alexander Pfander',
    sourceUrl: 'https://www.alexpfanderwriterdirector.com/',
    objectPosition: 'object-center',
  },
  {
    id: 'gutshaus-hohenholz-real',
    category: 'hohenholz',
    categoryLabel: 'Schloss Hohenholz',
    src: '/src/assets/images/real/hohenholz_gutshaus.jpg',
    alt: 'Gutshaus bzw. Schloss Hohenholz in Krackow, Vorpommern (Südwestseite)',
    title: 'Schloss / Gutshaus Hohenholz (Südwestseite)',
    datePlace: 'Hohenholz (Krackow) · Aufnahme 2023',
    caption:
      'Südwestansicht des denkmalgeschützten Herrenhauses Hohenholz samt 10-Hektar-Park in Vorpommern – über Jahrzehnte sein Lebensmittelpunkt.',
    sourceLabel: 'Wikimedia Commons · Foto: Rauenstein (CC BY-SA 3.0)',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hohenholz,_Gutshaus.jpg',
    objectPosition: 'object-center',
  },
  {
    id: 'hohenholz-postkarte-1916',
    category: 'hohenholz',
    categoryLabel: 'Schloss Hohenholz',
    src: '/src/assets/images/real/hohenholz_historisch_1916.jpg',
    alt: 'Historische Ansichtskarte von Glasow bei Hohenholz, Kreis Randow, 1916',
    title: 'Historische Ansicht · Region Hohenholz (1916)',
    datePlace: 'Kreis Randow / Vorpommern · 1916',
    caption:
      'Zeitgenössische Postkarte aus dem alten Kreis Randow („Glasow bei Hohenholz“) – Zeugnis der historischen Kulturlandschaft rund um das Gut Hohenholz.',
    sourceLabel: 'Wikimedia Commons · Historisches Archivdokument',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Glasow-bei-Hohenholz-Pomm-Kreis-Randow-Pfarrhaus-und-Kirche-Schule-1916-www-Ansichtskartenversand-Lebbe-de.jpg',
    objectPosition: 'object-center',
  },
];

const GALLERY_PHOTOS_EN: GalleryPhoto[] = [
  {
    id: 'hohenholz-interview',
    category: 'hohenholz',
    categoryLabel: 'Schloss Hohenholz',
    src: '/assets/aistudio/In_Hohenholz_Interview_aa781385.jpeg',
    alt: 'Dr. iur. Heinrich Nikolaus Pfander wearing a summer hat in front of the Baroque facade of Schloss Hohenholz',
    title: 'In Front of Schloss Hohenholz (Interview)',
    datePlace: 'Hohenholz · Western Pomerania',
    caption:
      'Dr. Nikolaus Pfander standing before the Baroque main facade of the New Manor at Hohenholz—the historic estate whose rescue and preservation shaped his later years.',
    sourceLabel: 'Pfander Family Archive',
    objectPosition: 'object-[65%_25%]',
  },
  {
    id: 'hohenholz-portal',
    category: 'hohenholz',
    categoryLabel: 'Schloss Hohenholz',
    src: '/assets/aistudio/In_Hohenholz_c10cebfd.jpeg',
    alt: 'Dr. Nikolaus Pfander in a brown corduroy jacket in front of the historic arched portal at Hohenholz',
    title: 'At the Portal of Schloss Hohenholz',
    datePlace: 'Hohenholz · Western Pomerania',
    caption:
      'At the old brick-and-stucco archway of the Hohenholz estate—for decades his home, writing retreat, and backdrop for documentaries and feature films.',
    sourceLabel: 'Pfander Family Archive',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'pfandersport-hamburg',
    category: 'pionier',
    categoryLabel: 'Pfander Sport',
    src: '/assets/aistudio/Pfandersport_4cc0b72e.jpeg',
    alt: 'Historic black-and-white photograph of an early Pfander Sport skateboarding demonstration in the late 1970s',
    title: 'Pfander Sport · Skateboarding Pioneer Era',
    datePlace: 'Hamburg · Late 1970s',
    caption:
      'Archival photograph from the founding years of “Pfander Sport”: one of the earliest skateboarding demonstrations and competitions in late-1970s Germany.',
    sourceLabel: 'Pfander Family Archive',
    objectPosition: 'object-center',
  },
  {
    id: 'familie-taiwan',
    category: 'familie',
    categoryLabel: 'Family & Taiwan',
    src: '/assets/aistudio/Familie_in_Taiwan_7706a815.jpeg',
    alt: 'Family portrait of Dr. Nikolaus Pfander with his wife and two sons during their years in Taiwan',
    title: 'Family Portrait in Taiwan',
    datePlace: 'Taipei, Taiwan · 1980 – 1984',
    caption:
      'Family portrait from the years in Taipei, where Dr. Pfander built local sourcing and manufacturing operations for Pfander Sport.',
    sourceLabel: 'Pfander Family Archive',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'portrait-gelb',
    category: 'familie',
    categoryLabel: 'Family & Portraits',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_07.10.46_063ba17a.jpeg',
    alt: 'Later-life portrait of Dr. Heinrich Nikolaus Pfander smiling in a mustard-yellow sweater',
    title: 'A Warm Smile Among Family',
    datePlace: 'Family Photograph · Later Years',
    caption:
      'A candid, heartfelt portrait taken within the family circle, capturing his alert gaze and lifelong good humor.',
    sourceLabel: 'Pfander Family Archive',
    objectPosition: 'object-top',
  },
  {
    id: 'hochzeit-pfander',
    category: 'familie',
    categoryLabel: 'Family & Portraits',
    src: '/assets/aistudio/Hochzeit_b6aea0dc.jpeg',
    alt: 'Wedding photograph of Nikolaus Pfander and his wife outdoors with a bouquet of lilies of the valley',
    title: 'Wedding Day',
    datePlace: '1970s · Family Album',
    caption:
      'Bride and groom in spring—marking the beginning of a shared life journey spanning Hamburg, Taipei, and Western Pomerania.',
    sourceLabel: 'Pfander Family Archive',
    objectPosition: 'object-[50%_22%]',
  },
  {
    id: 'hansapark-ausflug',
    category: 'familie',
    categoryLabel: 'Family & Portraits',
    src: '/assets/aistudio/Hansapark_69b280e6.jpg',
    alt: 'Nikolaus Pfander in a leather jacket riding the log flume at Hansaland (Hansa-Park) with his sons',
    title: 'Family Outing at Hansaland',
    datePlace: 'Sierksdorf (Baltic Coast) · 1980s',
    caption:
      'A carefree moment with his sons on the water ride at Hansaland—reflecting his vitality and joy beyond the desk and boardroom.',
    sourceLabel: 'Pfander Family Archive',
    objectPosition: 'object-center',
  },
  {
    id: 'portrait-pfeife',
    category: 'studium',
    categoryLabel: 'Youth & University',
    src: '/assets/aistudio/mit_Pfeife_4ebed76e.jpeg',
    alt: 'Classic black-and-white portrait of young Nikolaus Pfander in a tweed jacket holding a pipe',
    title: 'Portrait with Pipe',
    datePlace: 'Late 1960s / Early 1970s',
    caption:
      'Expressive black-and-white portrait of the young jurist and doctoral candidate—wry gaze, tweed jacket, and pipe.',
    sourceLabel: 'Pfander Family Archive',
    objectPosition: 'object-top',
  },
  {
    id: 'corpskneipe-seppl',
    category: 'studium',
    categoryLabel: 'Youth & University',
    src: '/assets/aistudio/Corpskneipe_1__df92ae0f.jpeg',
    alt: 'Student photograph of Nikolaus Pfander in Corps Suevia Heidelberg regalia inside the historic Zum Seppl tavern',
    title: 'Corps Suevia Heidelberg (“Zum Seppl”)',
    datePlace: 'Heidelberg · Early 1960s',
    caption:
      'As an active member of the “Heidelberger Schwaben” (Corps Suevia Heidelberg) during a gathering at Heidelberg’s legendary historic tavern “Zum Seppl.”',
    sourceLabel: 'Pfander Family Archive',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'mit-bruder',
    category: 'studium',
    categoryLabel: 'Youth & University',
    src: '/assets/aistudio/Mit_Bruder_e760a453.jpeg',
    alt: 'Nikolaus Pfander in a three-piece suit laughing outdoors with his brother and friends',
    title: 'With His Brother and Friends',
    datePlace: 'Family Archive · 1960s/1970s',
    caption:
      'Lively outdoor gathering with his brother and companions—marked by wit, camaraderie, and intellectual exchange.',
    sourceLabel: 'Pfander Family Archive',
    objectPosition: 'object-[50%_18%]',
  },
  {
    id: 'tennis-1966',
    category: 'studium',
    categoryLabel: 'Youth & University',
    src: '/assets/aistudio/Tennis_777cef3e.jpeg',
    alt: 'Newspaper clipping dated 27 June 1966 showing Nicolaus Pfander playing tennis with handwritten score 3:6, 7:5, 4:6',
    title: 'Tournament Tennis · “Fierce Resistance”',
    datePlace: 'Newspaper Clipping · 27 June 1966',
    caption:
      '“Nicolaus Pfander put up fierce resistance against eventual champion Rode” (handwritten score: 3–6, 7–5, 4–6)—reflecting his competitive spirit in his youth.',
    sourceLabel: 'Newspaper Archive / Family Album (1966)',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'schloss-hohenholz-sommer',
    category: 'hohenholz',
    categoryLabel: 'Schloss Hohenholz',
    src: '/src/assets/images/real/schloss_hohenholz_sommer.jpg',
    alt: 'Schloss Hohenholz in summer with mature park trees and veranda during film production',
    title: 'Schloss Hohenholz – Park & Summer View',
    datePlace: 'Hohenholz (Krackow) · Summer View',
    caption:
      'Hohenholz Manor bathed in summer light during filming on the family estate, showing the restored facade and the great park oak.',
    sourceLabel: 'Pfander Film Archive / Alexander Pfander',
    sourceUrl: 'https://www.alexpfanderwriterdirector.com/',
    objectPosition: 'object-center',
  },
  {
    id: 'gutshaus-hohenholz-real',
    category: 'hohenholz',
    categoryLabel: 'Schloss Hohenholz',
    src: '/src/assets/images/real/hohenholz_gutshaus.jpg',
    alt: 'Hohenholz Manor House in Krackow, Western Pomerania (southwest facade)',
    title: 'Hohenholz Manor House (Southwest Facade)',
    datePlace: 'Hohenholz (Krackow) · Photographed 2023',
    caption:
      'Southwest view of the listed manor house at Hohenholz with its 10-hectare park in Western Pomerania—his home for several decades.',
    sourceLabel: 'Wikimedia Commons · Photo: Rauenstein (CC BY-SA 3.0)',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hohenholz,_Gutshaus.jpg',
    objectPosition: 'object-center',
  },
  {
    id: 'hohenholz-postkarte-1916',
    category: 'hohenholz',
    categoryLabel: 'Schloss Hohenholz',
    src: '/src/assets/images/real/hohenholz_historisch_1916.jpg',
    alt: 'Historic 1916 postcard of Glasow near Hohenholz, Kreis Randow',
    title: 'Historic View · Hohenholz Region (1916)',
    datePlace: 'Kreis Randow / Pomerania · 1916',
    caption:
      'Period postcard from the former Kreis Randow (“Glasow near Hohenholz”), bearing witness to the historic cultural landscape surrounding the estate.',
    sourceLabel: 'Wikimedia Commons · Historical Archival Document',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Glasow-bei-Hohenholz-Pomm-Kreis-Randow-Pfarrhaus-und-Kirche-Schule-1916-www-Ansichtskartenversand-Lebbe-de.jpg',
    objectPosition: 'object-center',
  },
];

const YOUTUBE_CHANNEL_DE = {
  handle: '@Hautbaton',
  url: 'https://www.youtube.com/@Hautbaton',
  tagline: 'Channel for European resistance history secrets and enigimes',
  description:
    'Auf seinem eigenen YouTube-Kanal „@Hautbaton“ las Dr. iur. Heinrich Nikolaus Pfander zentrale Kapitel seiner historischen Romane (in deutscher und englischer Fassung) persönlich ein und hielt seine Gedanken zu Banken, Justizreform, Steuergerechtigkeit, Gesellschaft und Frieden in persönlichen Videobeiträgen fest.',
};

const YOUTUBE_CHANNEL_EN = {
  handle: '@Hautbaton',
  url: 'https://www.youtube.com/@Hautbaton',
  tagline: 'Channel for European resistance history secrets and enigimes',
  description:
    'On his personal YouTube channel “@Hautbaton”, Dr. iur. Heinrich Nikolaus Pfander recorded readings of key chapters from his historical novels (in both German and English) and shared candid video essays on banking, judicial reform, tax justice, society, and peace.',
};

const YOUTUBE_PLAYLISTS_DE: YoutubeEntry[] = [
  {
    id: 'pl-sardan',
    kind: 'Lesung',
    title: 'Lesungen „Sardan – Discordia“',
    subtitle:
      'Mehrteilige Autorenlesung aus dem Sardan-Roman (u. a. Folge 22–26, Deutsch & Englisch)',
    url: 'https://www.youtube.com/playlist?list=PLE027B125D642FD23',
  },
  {
    id: 'pl-coesre',
    kind: 'Lesung',
    title: "Lesungen „Grand Coesre's Sekret“",
    subtitle:
      'Ausführliche Videolesung durch den Autor (Kapitel 10–24 sowie englische Lesungen)',
    url: 'https://www.youtube.com/playlist?list=PL1EF7F699A075209E',
  },
  {
    id: 'pl-manifeste',
    kind: 'Zeitbetrachtung',
    title: 'European historique resistance manifests',
    subtitle:
      'Gesellschaftliche und politische Manifeste sowie persönliche Stellungnahmen',
    url: 'https://www.youtube.com/playlist?list=PL2015025EB2E1DE52',
  },
];

const YOUTUBE_PLAYLISTS_EN: YoutubeEntry[] = [
  {
    id: 'pl-sardan',
    kind: 'Reading',
    title: 'Readings: “Sardan – Discordia”',
    subtitle:
      'Multi-part author readings from the Sardan novel (incl. episodes 22–26, German & English)',
    url: 'https://www.youtube.com/playlist?list=PLE027B125D642FD23',
  },
  {
    id: 'pl-coesre',
    kind: 'Reading',
    title: "Readings: “Grand Coesre's Sekret”",
    subtitle:
      'Extensive video readings by the author (Chapters 10–24 as well as English readings)',
    url: 'https://www.youtube.com/playlist?list=PL1EF7F699A075209E',
  },
  {
    id: 'pl-manifeste',
    kind: 'Essays',
    title: 'European historique resistance manifests',
    subtitle:
      'Social, historical, and political manifestos and personal statements',
    url: 'https://www.youtube.com/playlist?list=PL2015025EB2E1DE52',
  },
];

const YOUTUBE_VIDEOS_DE: YoutubeEntry[] = [
  {
    id: 'vid-banken',
    kind: 'Bankwesen',
    title: 'Zum Kredit- und Hedgegeschäft der Banken',
    subtitle:
      'Analyse des ehemaligen Deutsche-Bank-Juristen und Gerling-Generalbevollmächtigten zu Kreditrisiken und Hedgegeschäften',
    url: 'https://www.youtube.com/watch?v=bIKWbyBK_VQ',
  },
  {
    id: 'vid-justiz',
    kind: 'Justiz & Steuerrecht',
    title:
      'Im Zweifel für den Schwachen – Zur notwendigen Reform unseres Justizsystems',
    subtitle:
      'Rechtsphilosophisches Plädoyer und kritische Überlegungen eines promovierten Juristen zur Reform der Justiz',
    url: 'https://www.youtube.com/watch?v=KiUCSxX6TwI',
  },
  {
    id: 'vid-steuer',
    kind: 'Justiz & Steuerrecht',
    title: 'Für ein gerechtes Steuer-System – Ein konkreter Vorschlag',
    subtitle:
      'Konkrete steuerrechtliche Thesen des Autors der Monografie „Die Zusage im öffentlichen Recht“',
    url: 'https://www.youtube.com/watch?v=r9NJB6UuVlc',
  },
  {
    id: 'vid-frieden',
    kind: 'Zeitbetrachtung',
    title: 'Herr, gib Frieden! Schalom!',
    subtitle: 'Persönlicher Friedensappell und geschichtsphilosophische Betrachtung',
    url: 'https://www.youtube.com/watch?v=lVc40CNt50g',
  },
  {
    id: 'vid-nichtwaehler',
    kind: 'Zeitbetrachtung',
    title: 'Ich bin ein Nicht-Wähler – zum ersten Mal in meinem langen Leben!',
    subtitle:
      'Unkonventionelle politische Rückschau und persönliche Standpunktbestimmung',
    url: 'https://www.youtube.com/watch?v=8Fc4Lj63JvQ',
  },
  {
    id: 'vid-konsum',
    kind: 'Zeitbetrachtung',
    title: 'Konsum ist Unsinn – Siebtes Manifest Europäische Resistance',
    subtitle:
      'Kulturkritische Gedanken über Maß, Konsumgesellschaft und Unabhängigkeit',
    url: 'https://www.youtube.com/watch?v=oS27jmoP-z8',
  },
];

const YOUTUBE_VIDEOS_EN: YoutubeEntry[] = [
  {
    id: 'vid-banken',
    kind: 'Banking',
    title: 'On Banks’ Credit and Hedging Business',
    subtitle:
      'German-language analysis (“Zum Kredit- und Hedgegeschäft der Banken”) by the former Deutsche Bank jurist and Gerling representative',
    url: 'https://www.youtube.com/watch?v=bIKWbyBK_VQ',
  },
  {
    id: 'vid-justiz',
    kind: 'Law & Taxation',
    title: 'In Doubt, For the Vulnerable – On Reforming Our Justice System',
    subtitle:
      'Legal-philosophical plea (“Im Zweifel für den Schwachen”) by a doctor of law on judicial accountability',
    url: 'https://www.youtube.com/watch?v=KiUCSxX6TwI',
  },
  {
    id: 'vid-steuer',
    kind: 'Law & Taxation',
    title: 'For a Fair Tax System – A Concrete Proposal',
    subtitle:
      'Tax-law theses (“Für ein gerechtes Steuer-System”) by the author of “Die Zusage im öffentlichen Recht”',
    url: 'https://www.youtube.com/watch?v=r9NJB6UuVlc',
  },
  {
    id: 'vid-frieden',
    kind: 'Reflections',
    title: 'Lord, Grant Peace! Shalom! (“Herr, gib Frieden! Schalom!”)',
    subtitle: 'Personal appeal for peace and historical-philosophical reflection',
    url: 'https://www.youtube.com/watch?v=lVc40CNt50g',
  },
  {
    id: 'vid-nichtwaehler',
    kind: 'Reflections',
    title: 'A Non-Voter for the First Time in My Long Life',
    subtitle:
      'Unconventional political reflection and personal statement (“Ich bin ein Nicht-Wähler”)',
    url: 'https://www.youtube.com/watch?v=8Fc4Lj63JvQ',
  },
  {
    id: 'vid-konsum',
    kind: 'Reflections',
    title: 'Consumerism Is Nonsense – Seventh Manifesto',
    subtitle:
      'Cultural reflections on moderation, consumer society, and independence (“Konsum ist Unsinn”)',
    url: 'https://www.youtube.com/watch?v=oS27jmoP-z8',
  },
];

const EXTERNAL_REFERENCES_DE: ExternalReference[] = [
  {
    title: 'YouTube-Kanal · @Hautbaton',
    subtitle:
      'Autorenlesungen (Sardan-Discordia, Grand Coesre) und Videoessays zu Recht, Banken & Zeitgeschehen',
    url: 'https://www.youtube.com/@Hautbaton',
  },
  {
    title: 'Wikipedia · Hohenholz (Krackow)',
    subtitle: 'Orts- und Gutsgeschichte des Ortsteils Hohenholz in Vorpommern',
    url: 'https://de.wikipedia.org/wiki/Hohenholz_(Krackow)',
  },
  {
    title: 'Boardstein · Pfander Sports Hamburg',
    subtitle:
      'Rückblick zur deutschen Skateboard-Historie und den 1980er Jahren',
    url: 'https://www.boardstein.com/2023/01/allgemein/kompletter-board-sammel-amok-teil-3/',
  },
  {
    title: 'National Skateboard Review · Archiv 1977',
    subtitle:
      'Historische Erwähnung von Pfander-Sport als deutscher Pionierfirma',
    url: 'http://nationalskateboardreview.com/SlalomRacing/?s=Pfander',
  },
  {
    title: 'Open Library · Nikolaus Pfander',
    subtitle:
      'Bibliografisches Autorenverzeichnis (u. a. Dissertation & Sardan-Zyklus)',
    url: 'https://openlibrary.org/authors/OL2154069A/Nikolaus_Pfander',
  },
  {
    title: 'Open Library · Heinrich Nikolaus Pfander',
    subtitle:
      'Weitere Werkausgaben (Masque de Fer, Format-Theorie, Sardan Band I)',
    url: 'https://openlibrary.org/authors/OL3702466A/Heinrich_Nikolaus_Pfander',
  },
  {
    title: 'Duncker & Humblot · Die Zusage im öffentlichen Recht',
    subtitle:
      'Verlags- und Katalogsuche zur Monografie von 1970 (ISBN 978-3-428-02103-1)',
    url: 'https://www.duncker-humblot.de/suche?q=9783428021031',
  },
];

const EXTERNAL_REFERENCES_EN: ExternalReference[] = [
  {
    title: 'YouTube Channel · @Hautbaton',
    subtitle:
      'Author readings (Sardan-Discordia, Grand Coesre) and video essays on law, banking & society',
    url: 'https://www.youtube.com/@Hautbaton',
  },
  {
    title: 'Wikipedia · Hohenholz (Krackow)',
    subtitle: 'Local and estate history of Hohenholz in Western Pomerania',
    url: 'https://de.wikipedia.org/wiki/Hohenholz_(Krackow)',
  },
  {
    title: 'Boardstein · Pfander Sports Hamburg',
    subtitle:
      'Retrospective on German skateboarding history and the 1980s hardware era',
    url: 'https://www.boardstein.com/2023/01/allgemein/kompletter-board-sammel-amok-teil-3/',
  },
  {
    title: 'National Skateboard Review · 1977 Archive',
    subtitle:
      'Historical mention of Pfander-Sport as an early German skateboarding pioneer',
    url: 'http://nationalskateboardreview.com/SlalomRacing/?s=Pfander',
  },
  {
    title: 'Open Library · Nikolaus Pfander',
    subtitle:
      'Bibliographic author record (dissertation & Sardan literary cycle)',
    url: 'https://openlibrary.org/authors/OL2154069A/Nikolaus_Pfander',
  },
  {
    title: 'Open Library · Heinrich Nikolaus Pfander',
    subtitle:
      'Additional editions (Masque de Fer, Format-Theorie, Sardan Vol. I)',
    url: 'https://openlibrary.org/authors/OL3702466A/Heinrich_Nikolaus_Pfander',
  },
  {
    title: 'Duncker & Humblot · Die Zusage im öffentlichen Recht',
    subtitle:
      'Publisher catalog search for the 1970 legal monograph (ISBN 978-3-428-02103-1)',
    url: 'https://www.duncker-humblot.de/suche?q=9783428021031',
  },
];

const INITIAL_CONDOLENCES_DE: CondolenceEntry[] = [
  {
    id: 'c1',
    author: 'Prof. Dr. H. Lindemann',
    relation: 'Juristischer Weggefährte (Muster-Eintrag)',
    date: '29. September 2026',
    message:
      'Mit Dr. Nikolaus Pfander verlieren wir einen Juristen mit langem Atem, dessen Untersuchungen zu Zusage und Vertrauensschutz bis heute Maßstäbe setzen. Seine geistige Unabhängigkeit wird unvergessen bleiben.',
  },
  {
    id: 'c2',
    author: 'Nachbarn und Freunde aus Vorpommern',
    relation: 'Krackow & Hohenholz (Muster-Eintrag)',
    date: '2. Oktober 2026',
    message:
      'Über viele Jahre gehörte Dr. Pfander zu Schloss Hohenholz und seiner besonderen Atmosphäre. Wir gedenken seiner in stiller Verbundenheit.',
  },
];

const INITIAL_CONDOLENCES_EN: CondolenceEntry[] = [
  {
    id: 'c1',
    author: 'Prof. Dr. H. Lindemann',
    relation: 'Legal Colleague (Sample Entry)',
    date: '29 September 2026',
    message:
      'In Dr. Nikolaus Pfander we lose a jurist of remarkable depth whose scholarship on official assurances and good faith continues to set standards today. His intellectual independence will never be forgotten.',
  },
  {
    id: 'c2',
    author: 'Neighbors and Friends in Western Pomerania',
    relation: 'Krackow & Hohenholz (Sample Entry)',
    date: '2 October 2026',
    message:
      'For many years, Dr. Pfander belonged to Schloss Hohenholz and its singular atmosphere. We remember him in quiet gratitude and solidarity.',
  },
];

const UI_COPY_DE: UiCopy = {
  pageTitle: 'In Memoriam Dr. iur. Heinrich Nikolaus Pfander (1940 – 2026)',
  brandWordmark: 'Dr. iur. Nikolaus Pfander',
  navAriaLabel: 'Hauptnavigation',
  nav: {
    memorial: 'Gedenken',
    biography: 'Lebensweg',
    works: 'Werk',
    gallery: 'Andenken',
  },
  condolenceButton: 'Kondolenzbuch',
  condolenceOpenMobile: 'Kondolenzbuch öffnen',
  menuOpenLabel: 'Menü öffnen',
  menuCloseLabel: 'Menü schließen',
  langSwitchAria: 'Sprache wählen',
  hero: {
    kicker: 'Nachruf & Würdigung',
    years: '1940 – 2026',
    headingTop: 'In Memoriam',
    headingName: 'Dr. iur. Heinrich Nikolaus Pfander',
    datesLine: '* 28. September 1940   ·   † 24. September 2026',
    quote: '„Wer hat gesagt, niemand sei eine Insel?“',
    quoteAttribution:
      'Erster Satz aus Nikolaus Pfanders Roman „Sardan – Discordia“ (2006)',
    leadText:
      'Vom frühen Black-Jack-Counter-Profi nach Thorps „Beat the Dealer“ über die Deutsche Bank unter Franz Heinrich Ulrich und den kühlen Kopf als Gerling-Generalbevollmächtigter in der Herstatt-Krise, vom Skateboard-Pionier mit „Pfander Sport“ (1976) bis hin zum Retter von Schloss Hohenholz und Buchautor.',
    ctaBio: 'Über sein Leben & Wirken',
    ctaGallery: 'Fotogalerie & Erinnerungen',
    portraitAlt:
      'Porträt von Dr. iur. Heinrich Nikolaus Pfander im Alter von ca. 75 Jahren',
    portraitTitle: 'Dr. iur. Heinrich Nikolaus Pfander',
    portraitDatePlace: 'Porträt · Im Alter von ca. 75 Jahren',
    portraitCaptionModal:
      '„Ein unkonventioneller Geist und feiner Analytiker. Seine Tatkraft und sein Esprit bleiben unvergessen.“',
    portraitAria: 'Porträt vergrößert ansehen',
    portraitCaptionMain:
      'Dr. iur. Heinrich Nikolaus Pfander · im Alter von ca. 75 Jahren',
    archiveLabel: 'Familienarchiv',
    viewLabel: 'Ansicht',
  },
  obituary: {
    kicker: 'Nachruf · Worte des Abschieds',
    lead: 'Wir nehmen Abschied von einem außergewöhnlichen Lebenswerk und einem faszinierenden Menschen.',
    name: 'Dr. iur. Heinrich Nikolaus Pfander',
    dates: '* 28. September 1940   † 24. September 2026',
    paragraphs: [
      'Sein scharfer Verstand, sein Mut und seine Vielseitigkeit prägten seinen Weg: Von der Deutschen Bank zum kühlen Kopf als Gerling-Generalbevollmächtigter in der Herstatt-Krise, vom visionären Gründer und Skateboard-Pionier mit „Pfander Sport“ bis hin zum passionierten Retter von Schloss Hohenholz und Buchautor.',
      'Ein unkonventioneller Geist und feiner Analytiker hat uns verlassen. Seine Tatkraft und sein Esprit bleiben unvergessen.',
    ],
    signature:
      'In dankbarer Erinnerung und tiefer Trauer · Die Familie und Weggefährten',
  },
  biography: {
    kicker: 'Biografie & Lebensstationen',
    heading: 'Von der Finanzwelt über Pfander Sport nach Schloss Hohenholz',
    introParagraph:
      'Nur wenige Lebensläufe vereinen so gegensätzliche Welten in einer Person: Nach seiner Aktivitas bei den Heidelberger Schwaben (Corps Suevia Heidelberg), der Hamburger Promotion und Abenteuern als einer der ersten professionellen Black-Jack-Kartenzähler Deutschlands arbeitete Dr. iur. Heinrich Nikolaus Pfander bei der Deutschen Bank unter Franz Heinrich Ulrich und vertrat Hans Gerling in der Herstatt-Krise, ehe er 1976 „Pfander Sport“ gründete, in Taipeh einkaufte, Schloss Hohenholz rettete und Romane verfasste.',
    figureAlt:
      'Dr. iur. Heinrich Nikolaus Pfander mit Sommerhut vor der barocken Fassade von Schloss Hohenholz',
    figureFallback: 'Dr. Pfander vor Schloss Hohenholz',
    figureCaption: 'Abb. 01 · Dr. Nikolaus Pfander vor Schloss Hohenholz',
    overviewLabel: 'Lebensabschnitte im Überblick',
    filterAria: 'Lebensstationen filtern',
    tabs: [
      { key: 'alle', label: 'Alle' },
      { key: 'jurist', label: 'Bank & Recht' },
      { key: 'pionier', label: 'Pionier & Unternehmer' },
      { key: 'hohenholz', label: 'Schloss Hohenholz' },
      { key: 'autor', label: 'Autor' },
    ],
  },
  works: {
    kicker: 'Bibliografie · Verifizierte Ausgaben & ISBNs',
    heading: 'Wissenschaftliches & Literarisches Werk',
    description:
      'Von seiner rechtswissenschaftlichen Dissertation bei Duncker & Humblot bis zu den vielbändigen historischen Erzählungen des Sardan-Zyklus – alle aufgeführten Titel, ISBNs und Verlagsverweise entstammen öffentlichen Bibliothekskatalogen.',
    isbnPrefix: 'ISBN:',
    excerptButton: 'Leseprobe',
    acquireButton: 'Buch beziehen',
    additionalHeading: 'Weitere dokumentierte Veröffentlichungen',
    catalogEntryButton: 'Katalogeintrag',
    youtubeKicker: 'O-Töne & Lesungen · @Hautbaton',
    youtubeHeading: 'Videokanal „Hautbaton“ · Romanlesungen & Zeitansichten',
    youtubeDescription: YOUTUBE_CHANNEL_DE.description,
    youtubeChannelCta: 'YouTube-Kanal @Hautbaton',
    playlistPrefix: 'Playlist',
    playlistOpen: 'Playlist öffnen',
    essaysHeading: 'Ausgewählte Videoessays & Vorträge von Dr. Pfander',
  },
  gallery: {
    kicker: 'Familienarchiv & Dokumentierte Aufnahmen',
    heading: 'Galerie & Andenken',
    description:
      'Persönliche Fotografien von den Heidelberger Studienjahren über die Pionierzeit mit Pfander Sport und die Jahre in Taiwan bis hin zu Schloss Hohenholz in Vorpommern.',
    shareMemoryButton: 'Erinnerung teilen',
    countOf: (shown, total) => `${shown} von ${total} Aufnahmen`,
    filterAria: 'Fotogalerie filtern',
    tabs: [
      { key: 'alle', label: 'Alle Aufnahmen' },
      { key: 'studium', label: 'Jugend & Studium' },
      { key: 'familie', label: 'Familie & Taiwan' },
      { key: 'pionier', label: 'Pfander Sport' },
      { key: 'hohenholz', label: 'Schloss Hohenholz' },
    ],
    platePrefix: 'Abb.',
    enlargeAria: (title) => `${title} vergrößert ansehen`,
    viewLabel: 'Ansicht',
    referencesHeading: 'Archive, Nachweise & weiterführende Links',
    remembranceHeading: 'Worte des Gedenkens',
    condolenceCount: (n) => `${n} Einträge im Gedenkbuch`,
  },
  footer: {
    heading: 'In Memoriam Dr. iur. Heinrich Nikolaus Pfander',
    datesPlace:
      '* 28. September 1940 · † 24. September 2026 · Hohenholz (Krackow)',
    condolence: 'Kondolenzbuch',
    impressum: 'Impressum',
    privacy: 'Datenschutz',
    summary:
      'Gedenkseite zum Andenken an Leben, rechtswissenschaftliches, unternehmerisches und literarisches Werk von Dr. iur. Heinrich Nikolaus Pfander.',
    region: 'Hohenholz · Vorpommern',
  },
  modals: {
    closeLabel: 'Dialog schließen',
    fallbackImageSublabel: 'Archivbild · Platzhalter',
    excerptKicker: (year, publisher) => `Leseprobe · ${year} · ${publisher}`,
    acquireKicker: 'Verlag, Buchhandel & Kataloge',
    authorYearPrefix: '·',
    publisherLabel: 'Verlag:',
    linksHeading: 'Direkte Bezugs- und Kataloglinks',
    familyArchiveHeading: 'Anfrage an das Familienarchiv Hohenholz',
    inquiryThanks: (name, title) =>
      `Vielen Dank, ${name}. Ihre Anfrage zu „${title}“ wurde notiert. Für den direkten Kontakt steht zudem die Adresse`,
    inquiryContactNote: 'zur Verfügung.',
    inquiryNameLabel: 'Ihr Name *',
    inquiryNamePlaceholder: 'Vor- und Nachname',
    inquiryEmailLabel: 'Ihre E-Mail-Adresse *',
    inquiryEmailPlaceholder: 'name@beispiel.de',
    inquiryNoteLabel: 'Hinweis / Nachricht',
    inquiryNotePlaceholder:
      'Frage zu Restauflagen oder bibliografischen Hinweisen.',
    inquirySubmit: 'Anfrage vormerken',
    inquiryEmailButton: 'Per E-Mail anfragen',
    inquiryMailSubject: (title, isbn) => `Buchanfrage: ${title} (${isbn})`,
    photoOpenSource: 'Quelle öffnen',
    condolenceKicker: 'Stilles Andenken',
    condolenceTitle: 'Eintrag ins Kondolenzbuch',
    condolenceThanks:
      'Herzlichen Dank für Ihre persönlichen Worte der Erinnerung. Ihr Eintrag wurde in die Übersicht unter „Worte des Gedenkens“ aufgenommen.',
    condolenceBackButton: 'Zur Gedenkseite zurückkehren',
    condolenceIntro:
      'Hinterlassen Sie einen stillen Gruß, eine persönliche Erinnerung oder ein Wort der Verbundenheit an Dr. iur. Heinrich Nikolaus Pfander.',
    condolenceAuthorLabel: 'Ihr Name *',
    condolenceAuthorPlaceholder: 'Vor- und Nachname',
    condolenceRelationLabel: 'Verbundenheit / Rolle (optional)',
    condolenceRelationPlaceholder: 'z. B. Studienfreund, Kollege, Weggefährte',
    condolenceMessageLabel: 'Ihre Worte des Gedenkens *',
    condolenceMessagePlaceholder:
      'Teilen Sie eine Erinnerung oder einen Gedanken...',
    condolenceDefaultRelation: 'Wegbegleiter',
    condolenceCancel: 'Abbrechen',
    condolenceSubmit: 'Eintrag speichern',
    impressumKicker: 'Rechtliche Hinweise & Bildnachweise',
    impressumTitle: 'Impressum',
    impressumOrg:
      'Gedenkseite für Dr. iur. Heinrich Nikolaus Pfander (Hohenholz / Vorpommern)',
    impressumAddressTitle: 'Ortsangabe zum historischen Wirkungskreis:',
    impressumAddressLine1:
      'Hohenholz · 17329 Krackow (Landkreis Vorpommern-Greifswald)',
    impressumEmailLine: 'E-Mail (Kontakt Haus Hohenholz): post@haus-hohenholz.de',
    impressumCreditsLabel: 'Bildnachweise:',
    impressumCreditsText:
      'Persönliche Porträts, Familien- und Jugendaufnahmen (Heidelberg „Zum Seppl“, Turniertennis 1966, Pfander Sport Hamburg, Taiwan, Hansaland, Schloss Hohenholz) aus dem Familienarchiv Pfander; „Hohenholz, Gutshaus.jpg“ und „Glasow bei Hohenholz (1916)“ (Wikimedia Commons, Autor: Rauenstein, CC BY-SA 3.0); Sommeransicht Schloss Hohenholz (Archiv Pfander Film); Buchcover zu „Sardan – Discordia“ und „Cronica Sardani“ (Open Library).',
    privacyKicker: 'Rechtliche Hinweise',
    privacyTitle: 'Datenschutz',
    privacySubheading: 'Hinweise zur Datenverarbeitung (DSGVO)',
    privacyP1:
      'Diese Gedenkseite setzt keine Tracking-Cookies und übermittelt beim Aufruf keine personenbezogenen Nutzerprofile an Dritte.',
    privacyP2Title: 'Externe Verlinkungen:',
    privacyP2Text:
      'Beim Anklicken von Verweisen auf Buchhandlungen, Kataloge (Duncker & Humblot, Open Library, ZVAB, AbeBooks, Medimops, Thalia), den YouTube-Kanal @Hautbaton, Skateboard-Archive (Boardstein, National Skateboard Review) oder Bildarchive (Wikipedia, Wikimedia Commons) gelten die Datenschutzbestimmungen des jeweiligen Anbieters.',
  },
};

const UI_COPY_EN: UiCopy = {
  pageTitle: 'In Memoriam Dr. iur. Heinrich Nikolaus Pfander (1940 – 2026)',
  brandWordmark: 'Dr. iur. Nikolaus Pfander',
  navAriaLabel: 'Main navigation',
  nav: {
    memorial: 'Memorial',
    biography: 'Biography',
    works: 'Works',
    gallery: 'Gallery',
  },
  condolenceButton: 'Condolences',
  condolenceOpenMobile: 'Open Condolence Book',
  menuOpenLabel: 'Open menu',
  menuCloseLabel: 'Close menu',
  langSwitchAria: 'Select language',
  hero: {
    kicker: 'In Memoriam & Tribute',
    years: '1940 – 2026',
    headingTop: 'In Memoriam',
    headingName: 'Dr. iur. Heinrich Nikolaus Pfander',
    datesLine: '* 28 September 1940   ·   † 24 September 2026',
    quote: '“Who said no man is an island?”',
    quoteAttribution:
      'Opening sentence of Nikolaus Pfander’s novel “Sardan – Discordia” (2006)',
    leadText:
      'From early professional Blackjack card counting with Thorp’s “Beat the Dealer” to Deutsche Bank under Franz Heinrich Ulrich and Gerling’s General Representative during the Herstatt banking crisis; from German skateboarding pioneer with “Pfander Sport” (1976) to devoted savior of Schloss Hohenholz and author.',
    ctaBio: 'Life & Legacy',
    ctaGallery: 'Photo Gallery & Memories',
    portraitAlt:
      'Portrait of Dr. iur. Heinrich Nikolaus Pfander at approximately age 75',
    portraitTitle: 'Dr. iur. Heinrich Nikolaus Pfander',
    portraitDatePlace: 'Portrait · Around age 75',
    portraitCaptionModal:
      '“An unconventional mind and astute analyst. His energy and esprit will never be forgotten.”',
    portraitAria: 'Enlarge portrait',
    portraitCaptionMain:
      'Dr. iur. Heinrich Nikolaus Pfander · around age 75',
    archiveLabel: 'Family Archive',
    viewLabel: 'View',
  },
  obituary: {
    kicker: 'Obituary · Words of Farewell',
    lead: 'We bid farewell to an extraordinary life’s work and a remarkable man.',
    name: 'Dr. iur. Heinrich Nikolaus Pfander',
    dates: '* 28 September 1940   † 24 September 2026',
    paragraphs: [
      'His sharp intellect, courage, and versatility shaped every chapter of his path: from Deutsche Bank to a cool head as Hans Gerling’s General Representative during the Herstatt Crisis, from visionary founder and skateboarding pioneer with “Pfander Sport” to devoted restorer of Schloss Hohenholz and author.',
      'An unconventional spirit and keen analyst has left us. His drive and esprit remain unforgettable.',
    ],
    signature:
      'In grateful memory and deep sorrow · His Family and Companions',
  },
  biography: {
    kicker: 'Biography & Life Chapters',
    heading: 'From High Finance via Pfander Sport to Schloss Hohenholz',
    introParagraph:
      'Few lives unite such contrasting worlds in a single person: after his active student years with the “Heidelberger Schwaben” (Corps Suevia Heidelberg), his Hamburg doctorate, and exploits as one of Germany’s very first professional Blackjack card counters, Dr. iur. Heinrich Nikolaus Pfander worked at Deutsche Bank under Franz Heinrich Ulrich and guided Hans Gerling’s interests through the Herstatt Crisis—before founding “Pfander Sport” in 1976, sourcing in Taipei, rescuing Schloss Hohenholz, and writing historical novels.',
    figureAlt:
      'Dr. iur. Heinrich Nikolaus Pfander wearing a summer hat in front of the Baroque facade of Schloss Hohenholz',
    figureFallback: 'Dr. Pfander at Schloss Hohenholz',
    figureCaption: 'Fig. 01 · Dr. Nikolaus Pfander at Schloss Hohenholz',
    overviewLabel: 'Chapters at a Glance',
    filterAria: 'Filter life chapters',
    tabs: [
      { key: 'alle', label: 'All' },
      { key: 'jurist', label: 'Banking & Law' },
      { key: 'pionier', label: 'Pioneer & Ventures' },
      { key: 'hohenholz', label: 'Schloss Hohenholz' },
      { key: 'autor', label: 'Author' },
    ],
  },
  works: {
    kicker: 'Bibliography · Verified Editions & ISBNs',
    heading: 'Legal Scholarship & Literary Works',
    description:
      'From his legal monograph published by Duncker & Humblot to the multi-volume historical narratives of the Sardan cycle—all listed titles, ISBNs, and catalog links are verified against public library records.',
    isbnPrefix: 'ISBN:',
    excerptButton: 'Excerpt',
    acquireButton: 'Obtain Book',
    additionalHeading: 'Further Documented Publications',
    catalogEntryButton: 'Catalog Entry',
    youtubeKicker: 'Voice & Readings · @Hautbaton',
    youtubeHeading: 'YouTube Channel “Hautbaton” · Novel Readings & Essays',
    youtubeDescription: YOUTUBE_CHANNEL_EN.description,
    youtubeChannelCta: 'YouTube Channel @Hautbaton',
    playlistPrefix: 'Playlist',
    playlistOpen: 'Open playlist',
    essaysHeading: 'Selected Video Essays & Talks by Dr. Pfander',
  },
  gallery: {
    kicker: 'Family Archive & Documented Photographs',
    heading: 'Gallery & Remembrances',
    description:
      'Personal photographs spanning his Heidelberg university days, the pioneering era of Pfander Sport, the family’s years in Taiwan, and Schloss Hohenholz in Western Pomerania.',
    shareMemoryButton: 'Share a Memory',
    countOf: (shown, total) => `${shown} of ${total} photographs`,
    filterAria: 'Filter photo gallery',
    tabs: [
      { key: 'alle', label: 'All Photographs' },
      { key: 'studium', label: 'Youth & University' },
      { key: 'familie', label: 'Family & Taiwan' },
      { key: 'pionier', label: 'Pfander Sport' },
      { key: 'hohenholz', label: 'Schloss Hohenholz' },
    ],
    platePrefix: 'Fig.',
    enlargeAria: (title) => `Enlarge ${title}`,
    viewLabel: 'View',
    referencesHeading: 'Archives, Sources & Further Links',
    remembranceHeading: 'Words of Remembrance',
    condolenceCount: (n) => `${n} entries in the memorial book`,
  },
  footer: {
    heading: 'In Memoriam Dr. iur. Heinrich Nikolaus Pfander',
    datesPlace:
      '* 28 September 1940 · † 24 September 2026 · Hohenholz (Krackow)',
    condolence: 'Condolence Book',
    impressum: 'Legal Notice',
    privacy: 'Privacy',
    summary:
      'Memorial website honoring the life, legal scholarship, entrepreneurial spirit, and literary work of Dr. iur. Heinrich Nikolaus Pfander.',
    region: 'Hohenholz · Western Pomerania',
  },
  modals: {
    closeLabel: 'Close dialog',
    fallbackImageSublabel: 'Archival image · Unavailable',
    excerptKicker: (year, publisher) => `Excerpt · ${year} · ${publisher}`,
    acquireKicker: 'Publisher, Booksellers & Catalogs',
    authorYearPrefix: '·',
    publisherLabel: 'Publisher:',
    linksHeading: 'Direct Catalog & Bookseller Links',
    familyArchiveHeading: 'Inquiry to the Hohenholz Family Archive',
    inquiryThanks: (name, title) =>
      `Thank you, ${name}. Your inquiry regarding “${title}” has been noted. For direct correspondence, you may also write to`,
    inquiryContactNote: '.',
    inquiryNameLabel: 'Your Name *',
    inquiryNamePlaceholder: 'Full name',
    inquiryEmailLabel: 'Your Email Address *',
    inquiryEmailPlaceholder: 'name@example.com',
    inquiryNoteLabel: 'Message / Inquiry',
    inquiryNotePlaceholder:
      'Questions regarding remaining copies or bibliographic details.',
    inquirySubmit: 'Save Inquiry',
    inquiryEmailButton: 'Send via Email',
    inquiryMailSubject: (title, isbn) => `Book Inquiry: ${title} (${isbn})`,
    photoOpenSource: 'Open source',
    condolenceKicker: 'Quiet Remembrance',
    condolenceTitle: 'Sign the Condolence Book',
    condolenceThanks:
      'Thank you sincerely for your words of remembrance. Your tribute has been added to “Words of Remembrance”.',
    condolenceBackButton: 'Return to Memorial Page',
    condolenceIntro:
      'Leave a quiet greeting, a personal memory, or a message of sympathy in honor of Dr. iur. Heinrich Nikolaus Pfander.',
    condolenceAuthorLabel: 'Your Name *',
    condolenceAuthorPlaceholder: 'Full name',
    condolenceRelationLabel: 'Connection / Role (optional)',
    condolenceRelationPlaceholder: 'e.g. Fellow student, colleague, friend',
    condolenceMessageLabel: 'Your Words of Remembrance *',
    condolenceMessagePlaceholder: 'Share a memory or reflection...',
    condolenceDefaultRelation: 'Friend & Companion',
    condolenceCancel: 'Cancel',
    condolenceSubmit: 'Save Entry',
    impressumKicker: 'Legal Information & Image Credits',
    impressumTitle: 'Legal Notice (Impressum)',
    impressumOrg:
      'Memorial Page for Dr. iur. Heinrich Nikolaus Pfander (Hohenholz / Western Pomerania)',
    impressumAddressTitle: 'Historic Location & Reference:',
    impressumAddressLine1:
      'Hohenholz · 17329 Krackow (Vorpommern-Greifswald, Germany)',
    impressumEmailLine: 'Email (Haus Hohenholz): post@haus-hohenholz.de',
    impressumCreditsLabel: 'Image Credits:',
    impressumCreditsText:
      'Personal portraits, family, and student photographs (Heidelberg “Zum Seppl”, 1966 tournament tennis, Pfander Sport Hamburg, Taiwan, Hansaland, Schloss Hohenholz) from the Pfander Family Archive; “Hohenholz, Gutshaus.jpg” and “Glasow bei Hohenholz (1916)” (Wikimedia Commons, Author: Rauenstein, CC BY-SA 3.0); Summer view of Schloss Hohenholz (Pfander Film Archive); Book covers for “Sardan – Discordia” and “Cronica Sardani” (Open Library).',
    privacyKicker: 'Legal Information',
    privacyTitle: 'Privacy Policy',
    privacySubheading: 'Data Protection Notice (GDPR)',
    privacyP1:
      'This memorial page uses no tracking cookies and transmits no personal visitor profiles to third parties when accessed.',
    privacyP2Title: 'External Links:',
    privacyP2Text:
      'When clicking links to bookstores, catalogs (Duncker & Humblot, Open Library, ZVAB, AbeBooks, Medimops, Thalia), the YouTube channel @Hautbaton, skateboarding archives (Boardstein, National Skateboard Review), or image archives (Wikipedia, Wikimedia Commons), the privacy policies of those respective providers apply.',
  },
};

export function getMemorialContent(lang: Language) {
  return lang === 'en'
    ? {
        ui: UI_COPY_EN,
        biographyStations: BIOGRAPHY_STATIONS_EN,
        literaryWorks: LITERARY_WORKS_EN,
        additionalWorks: ADDITIONAL_WORKS_EN,
        galleryPhotos: GALLERY_PHOTOS_EN,
        youtubeChannel: YOUTUBE_CHANNEL_EN,
        youtubePlaylists: YOUTUBE_PLAYLISTS_EN,
        youtubeVideos: YOUTUBE_VIDEOS_EN,
        externalReferences: EXTERNAL_REFERENCES_EN,
        initialCondolences: INITIAL_CONDOLENCES_EN,
      }
    : {
        ui: UI_COPY_DE,
        biographyStations: BIOGRAPHY_STATIONS_DE,
        literaryWorks: LITERARY_WORKS_DE,
        additionalWorks: ADDITIONAL_WORKS_DE,
        galleryPhotos: GALLERY_PHOTOS_DE,
        youtubeChannel: YOUTUBE_CHANNEL_DE,
        youtubePlaylists: YOUTUBE_PLAYLISTS_DE,
        youtubeVideos: YOUTUBE_VIDEOS_DE,
        externalReferences: EXTERNAL_REFERENCES_DE,
        initialCondolences: INITIAL_CONDOLENCES_DE,
      };
}
