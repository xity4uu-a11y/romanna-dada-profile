export interface CareerEntry {
  id: string;
  period: string;
  organization: string;
  role: string;
  location: string;
  summary: string;
}

export interface VerbatimQuote {
  numeral: string;
  theme: string;
  quote: string;
  attribution: string;
}

export interface PressItem {
  year: string;
  publication: string;
  title: string;
  href: string;
}

export const PRESS_MASTHEADS = [
  "Forbes",
  "The Guardian",
  "Bloomberg",
  "The Times",
  "Harper’s Bazaar Arabia",
  "Arabian Business",
  "BBC",
];

export const CAREER_LEDGER: CareerEntry[] = [
  {
    id: "humanity-capital",
    period: "Present",
    organization: "Humanity Capital",
    role: "Founder & Managing Partner",
    location: "New York · Abu Dhabi · London",
    summary:
      "Growth equity and longevity-focused investment firm (evolving from Vitality Capital) backing category-defining companies reshaping health and human potential across New York, Abu Dhabi (ADGM), and London.",
  },
  {
    id: "shark-tank",
    period: "2024 — Present",
    organization: "Shark Tank Pakistan",
    role: "Founding Investor",
    location: "Pakistan",
    summary:
      "Joined the inaugural investor panel on Shark Tank Pakistan (Green Entertainment), backing high-conviction founders building scalable consumer, technology, and export-ready businesses from emerging markets.",
  },
  {
    id: "pwc-ventures",
    period: "2023 — 2025",
    organization: "PwC & Sovereign Venture Building",
    role: "Head of Ventures",
    location: "Riyadh · MENA",
    summary:
      "Institutional venture leadership across the Gulf—featured at LEAP 2025 as Head of Ventures, PwC Middle East, following executive leadership of a venture-building initiative within Saudi Arabia’s Public Investment Fund (BIAC) ecosystem.",
  },
  {
    id: "flyfwd",
    period: "2020 — 2024",
    organization: "FLYFWD Ventures",
    role: "Founding Partner",
    location: "London · Dubai · Singapore",
    summary:
      "Boutique venture advisory and growth practice supporting early-stage and scale-up founders across capital architecture, international market entry, and cross-border brand expansion between Europe, the GCC, and Asia.",
  },
  {
    id: "hijup-international",
    period: "2018 — 2020",
    organization: "HIJUP International",
    role: "Director, UK & International Markets",
    location: "London · Jakarta",
    summary:
      "Following the February 2018 acquisition of Haute Élan by Indonesian platform HIJUP (facilitated by Malaysian investor Aidijuma), led expansion into Europe, the United States, and Australia while launching private labels Nur, Nur Cosmetics, Rad, and Rad Junior alongside the WeAreOne Foundation.",
  },
  {
    id: "lmfw",
    period: "2016 — 2018",
    organization: "London Modest Fashion Week",
    role: "Creator & Founder",
    location: "Saatchi Gallery, London",
    summary:
      "Conceived and staged the inaugural London Modest Fashion Week at London’s Saatchi Gallery (18–19 February 2017), uniting more than 40 international designers and over 3,000 attendees before global media including The Guardian, BBC, Bloomberg, and Harper’s Bazaar.",
  },
  {
    id: "haute-elan",
    period: "2013 — 2018",
    organization: "Haute Élan",
    role: "Founder & Chief Executive",
    location: "Chelsea, London",
    summary:
      "Built an international luxury modestwear marketplace and Chelsea flagship curating over 150 independent designers worldwide, culminating in a cross-border strategic acquisition in February 2018.",
  },
  {
    id: "banking-bar",
    period: "Earlier",
    organization: "Morgan Stanley · ADCB · QIB",
    role: "Investment Banking, Venture Finance & UK Bar",
    location: "London · Abu Dhabi · Doha",
    summary:
      "Trained as a barrister in London before working across global investment banking and venture finance at Morgan Stanley, Abu Dhabi Commercial Bank, QIB (UK), and Qatar Venture Capital—having built a personal investment portfolio by age 21 and advised family conglomerates on private real estate and hospitality assets.",
  },
];

export const VERBATIM_QUOTES: VerbatimQuote[] = [
  {
    numeral: "I",
    theme: "On Purpose & Legacy",
    quote:
      "We believe our purpose is to serve others, and through this we create a legacy of serving.",
    attribution: "Arabian Business, November 2018",
  },
  {
    numeral: "II",
    theme: "On Founders in Extreme Markets",
    quote:
      "Entrepreneurs in extreme markets are for me like gold dust. If you can struggle and survive there, you can struggle and survive anywhere.",
    attribution: "Interview on Emerging & Frontier Markets",
  },
  {
    numeral: "III",
    theme: "On Global Demographic Shifts",
    quote:
      "A quarter of the world’s population are going to be Muslim by 2030. Sixty percent of that population will be under 30—so it’s really time for retailers to take notice.",
    attribution: "The Guardian, February 2017",
  },
];

export const PRESS_ARCHIVE: PressItem[] = [
  {
    year: "2025",
    publication: "LEAP · Riyadh",
    title: "Speaker Profile — Romanna Dada, Head of Ventures",
    href: "https://onegiantleap.com/speakers/romanna-dada",
  },
  {
    year: "2024",
    publication: "FUCHSIA Magazine",
    title: "Meet the Sharks: The Investors Behind Shark Tank Pakistan",
    href: "https://fuchsiamagazine.com/meet-the-sharks-investors-behind-shark-tank-pakistan/",
  },
  {
    year: "2022",
    publication: "Crunchmoms · Dubai",
    title: "Angel Investing 101 — Workshop with FLYFWD Ventures",
    href: "https://www.crunchmoms.com/event-details/angel-investing-101-what-it-means-and-how-to-get-started-today-workshop",
  },
  {
    year: "2018",
    publication: "Arabian Business",
    title: "Meet the Brit Entrepreneur Who Is Taking Modest Fashion Global",
    href: "https://www.arabianbusiness.com/business/407567-meet-the-brit-entrepreneur-who-is-taking-modest-fashion-global",
  },
  {
    year: "2017",
    publication: "The Guardian",
    title: "Generation M: How Young Muslim Women Are Driving a Modest Fashion Revolution",
    href: "https://www.theguardian.com/fashion/2017/feb/22/generation-m-how-young-muslim-women-are-driving-a-modest-fashion-revolution",
  },
  {
    year: "2017",
    publication: "Harper’s Bazaar Arabia",
    title: "Five Things You Need to Know About London’s Modest Fashion Week",
    href: "https://www.harpersbazaararabia.com/fashion/featured-news/5-things-you-need-to-know-about-londons-modest-fashion-week",
  },
  {
    year: "2016",
    publication: "The Guardian",
    title: "Changing Media Summit — Featured Speaker Directory",
    href: "https://www.theguardian.com/media-network/2015/oct/07/changing-media-summit-speakers-2016",
  },
];
