export interface Book {
  id: string;
  title: string;
  slug: string;
  author: string;
  description: string;
  language: "urdu" | "english" | "hindi" | "arabic";
  category: "Seerat"; // All books are Seerat (Prophet's Biography)
  coverImage: string;
  featured: boolean;
  rating?: number;
  isbn?: string;
  publisher?: string;
  publishedDate?: string;
  pages?: number;
  subjects?: string[];
  formats?: ("pdf" | "epub" | "text")[];
  edition?: string;
  language_native?: string;
  pdfUrl?: string;
}

export interface Audiobook {
  id: string;
  title: string;
  slug: string;
  author: string;
  description: string;
  language: "urdu" | "english" | "hindi" | "arabic";
  genre: string;
  coverImage: string;
  audioUrl: string;
  duration: number;
  featured: boolean;
  rating?: number;
  narrator?: string;
  publisher?: string;
  publishedDate?: string;
  subjects?: string[];
  formats?: ("mp3" | "m4b" | "vorbis")[];
  language_native?: string;
}

export const booksData: Book[] = [
  {
    id: "1",
    title: "The Life of Muhammad",
    slug: "the-life-of-muhammad",
    author: "Muhammad Husayn Haykal",
    description:
      "A biographical account of the Prophet Muhammad's life, examining his character, teachings, and the transformation he brought to Arabia. One of the most widely read Seerat works in the modern era.",
    language: "english",
    language_native: "English",
    category: "Seerat",
    coverImage: "/images/books/biography.jpg",
    featured: true,
    rating: 4.6,
    isbn: "978-9960898134",
    publisher: "Islamic Book Trust",
    publishedDate: "2005",
    pages: 580,
    subjects: ["Prophet Muhammad", "Biography", "Islamic History"],
    formats: ["pdf", "epub"],
    pdfUrl: "/pdfs/the-life-of-muhammad.pdf",
  },
  {
    id: "2",
    title: "Ar-Raheeq Al-Makhtum (The Sealed Nectar)",
    slug: "ar-raheeq-al-makhtum",
    author: "Safi-ur-Rahman al-Mubarakpuri",
    description:
      "Award-winning biography of Prophet Muhammad (PBUH), covering his life from birth to death with authentic references and historical context. Winner of the first prize in a worldwide Seerat competition.",
    language: "english",
    language_native: "English",
    category: "Seerat",
    coverImage: "/images/books/sealed-nectar.jpg",
    featured: true,
    rating: 4.9,
    isbn: "978-9960640924",
    publisher: "Darussalam",
    publishedDate: "2002",
    pages: 688,
    subjects: ["Prophet Muhammad", "Seerat", "Islamic Biography"],
    formats: ["pdf", "epub", "text"],
    edition: "Revised Edition",
    pdfUrl: "/pdfs/sealed-nectar.pdf",
  },
  {
    id: "3",
    title: "\u0633\u06CC\u0631\u062A \u0627\u0644\u0646\u0628\u06CC (Seerat-un-Nabi)",
    slug: "seerat-un-nabi-urdu",
    author: "Shibli Nomani & Sulaiman Nadvi",
    description:
      "Comprehensive Urdu biography of Prophet Muhammad covering all aspects of his life, society, and the message of Islam. A magnum opus of Seerat literature spanning multiple volumes.",
    language: "urdu",
    language_native: "\u0627\u0631\u062F\u0648",
    category: "Seerat",
    coverImage: "/images/books/seerat-nabi.jpg",
    featured: true,
    rating: 4.9,
    publisher: "Idara Shibli",
    publishedDate: "2010",
    pages: 850,
    subjects: ["\u0646\u0628\u06CC \u06A9\u0631\u06CC\u0645", "\u0633\u06CC\u0631\u062A", "\u0627\u0633\u0644\u0627\u0645\u06CC \u062A\u0627\u0631\u06CC\u062E"],
    formats: ["pdf", "text"],
    pdfUrl: "/pdfs/seerat-un-nabi.pdf",
  },
  {
    id: "4",
    title: "Muhammad: His Life Based on Earliest Sources",
    slug: "muhammad-earliest-sources",
    author: "Martin Lings",
    description:
      "A biographical account based on eighth and ninth-century Arabic sources, presenting the Prophet's life story in a compelling narrative form. Widely regarded as the finest English-language Seerat.",
    language: "english",
    language_native: "English",
    category: "Seerat",
    coverImage: "/images/books/martin-lings.jpg",
    featured: true,
    rating: 4.8,
    isbn: "978-1570004094",
    publisher: "Inner Traditions",
    publishedDate: "2006",
    pages: 400,
    subjects: ["Prophet Muhammad", "Biography", "Islamic History"],
    formats: ["pdf", "epub"],
    pdfUrl: "/pdfs/muhammad-earliest-sources.pdf",
  },
  {
    id: "5",
    title: "When the Moon Split",
    slug: "when-the-moon-split",
    author: "Safi-ur-Rahman al-Mubarakpuri",
    description:
      "An abridged version of the award-winning Sealed Nectar, making the Prophet's biography accessible to younger readers and new Muslims in a simplified, engaging narrative.",
    language: "english",
    language_native: "English",
    category: "Seerat",
    coverImage: "/images/books/moon-split.jpg",
    featured: false,
    rating: 4.7,
    isbn: "978-9960897288",
    publisher: "Darussalam",
    publishedDate: "2009",
    pages: 320,
    subjects: ["Prophet Muhammad", "Seerat", "Youth"],
    formats: ["pdf", "epub"],
    pdfUrl: "/pdfs/when-the-moon-split.pdf",
  },
  {
    id: "6",
    title: "Muhammad: Man and Prophet",
    slug: "muhammad-man-and-prophet",
    author: "Adil Salahi",
    description:
      "A detailed and comprehensive biography of the Prophet Muhammad (PBUH). Adil Salahi brings together the authoritative chronicles of the Prophet's life in a seamless, readable narrative.",
    language: "english",
    language_native: "English",
    category: "Seerat",
    coverImage: "/images/books/man-prophet.jpg",
    featured: false,
    rating: 4.5,
    isbn: "978-0860374251",
    publisher: "Islamic Foundation",
    publishedDate: "2010",
    pages: 820,
    subjects: ["Prophet Muhammad", "Biography", "Islamic Studies"],
    formats: ["pdf", "epub", "text"],
    pdfUrl: "/pdfs/muhammad-man-prophet.pdf",
  },
  {
    id: "7",
    title: "\u0631\u062D\u0645\u0629 \u0644\u0644\u0639\u0627\u0644\u0645\u06CC\u0646 (Rahmat-ul-lil-Alameen)",
    slug: "rahmat-ul-lil-alameen",
    author: "Qazi Muhammad Sulaiman Salman Mansurpuri",
    description:
      "A classic Urdu Seerat work highlighting the Prophet's mercy for all creation, covering his compassion, justice, and universal message of peace.",
    language: "urdu",
    language_native: "\u0627\u0631\u062F\u0648",
    category: "Seerat",
    coverImage: "/images/books/rahmat.jpg",
    featured: true,
    rating: 4.8,
    publisher: "Maktaba Rehmania",
    publishedDate: "2015",
    pages: 650,
    subjects: ["\u0646\u0628\u06CC \u06A9\u0631\u06CC\u0645", "\u0631\u062D\u0645\u062A", "\u0633\u06CC\u0631\u062A"],
    formats: ["pdf"],
    pdfUrl: "/pdfs/rahmat-ul-lil-alameen.pdf",
  },
  {
    id: "8",
    title: "\u0627\u0644\u0633\u06CC\u0631\u0629 \u0627\u0644\u0646\u0628\u0648\u06CC\u0629 (As-Sirah An-Nabawiyyah)",
    slug: "as-sirah-an-nabawiyyah",
    author: "\u0627\u0628\u0646 \u0647\u0634\u0627\u0645 (Ibn Hisham)",
    description:
      "The earliest and most comprehensive Arabic biography of Prophet Muhammad (PBUH), based on the work of Ibn Ishaq. A foundational text of Seerat literature.",
    language: "arabic",
    language_native: "\u0627\u0644\u0639\u0631\u0628\u064A\u0629",
    category: "Seerat",
    coverImage: "/images/books/ibn-hisham.jpg",
    featured: true,
    rating: 4.9,
    publisher: "Dar Al-Kutub Al-Ilmiyah",
    publishedDate: "2008",
    pages: 1200,
    subjects: ["\u0633\u064A\u0631\u0629 \u0646\u0628\u0648\u064A\u0629", "\u062A\u0627\u0631\u064A\u062E \u0625\u0633\u0644\u0627\u0645\u064A", "\u0627\u0644\u0646\u0628\u064A \u0645\u062D\u0645\u062F"],
    formats: ["pdf", "text"],
    pdfUrl: "/pdfs/as-sirah-an-nabawiyyah.pdf",
  },
  {
    id: "9",
    title: "The Prophet of Mercy",
    slug: "the-prophet-of-mercy",
    author: "Abu'l-Hasan Ali Nadwi",
    description:
      "A widely acclaimed work depicting the character, conduct, and qualities of the Prophet Muhammad (PBUH), emphasizing his role as a mercy to all of humanity.",
    language: "english",
    language_native: "English",
    category: "Seerat",
    coverImage: "/images/books/prophet-mercy.jpg",
    featured: false,
    rating: 4.6,
    isbn: "978-1872531939",
    publisher: "UK Islamic Academy",
    publishedDate: "2004",
    pages: 350,
    subjects: ["Prophet Muhammad", "Character", "Islamic Ethics"],
    formats: ["pdf", "epub"],
    pdfUrl: "/pdfs/prophet-of-mercy.pdf",
  },
  {
    id: "10",
    title: "Companions of the Prophet (Vol. 1 & 2)",
    slug: "companions-of-the-prophet",
    author: "Abdul Wahid Hamid",
    description:
      "Stories and biographies of notable companions (Sahaba) of Prophet Muhammad, providing insights into the early Muslim community and their devotion.",
    language: "english",
    language_native: "English",
    category: "Seerat",
    coverImage: "/images/books/companions.jpg",
    featured: true,
    rating: 4.7,
    isbn: "978-0860372509",
    publisher: "MELS Publishers",
    publishedDate: "1995",
    pages: 520,
    subjects: ["Sahaba", "Companions", "Prophet Muhammad", "Islamic History"],
    formats: ["pdf", "epub", "text"],
    pdfUrl: "/pdfs/companions-of-the-prophet.pdf",
  },
  {
    id: "11",
    title: "\u0632\u0627\u062F \u0627\u0644\u0645\u0639\u0627\u062F (Zad Al-Ma'ad)",
    slug: "zad-al-maad",
    author: "\u0627\u0628\u0646 \u0642\u06CC\u0645 \u0627\u0644\u062C\u0648\u0632\u06CC\u06C1 (Ibn Qayyim al-Jawziyya)",
    description:
      "A masterpiece covering the Prophet's daily practices, personal habits, worship, military campaigns, and judicial decisions \u2014 a complete guide to the Prophetic way of life.",
    language: "arabic",
    language_native: "\u0627\u0644\u0639\u0631\u0628\u064A\u0629",
    category: "Seerat",
    coverImage: "/images/books/zad-al-maad.jpg",
    featured: true,
    rating: 4.8,
    publisher: "Dar Ihya Al-Turath",
    publishedDate: "2012",
    pages: 1600,
    subjects: ["\u0627\u0644\u0633\u064A\u0631\u0629 \u0627\u0644\u0646\u0628\u0648\u064A\u0629", "\u0647\u062F\u064A \u0627\u0644\u0646\u0628\u064A", "\u0627\u0644\u0641\u0642\u0647"],
    formats: ["pdf"],
    pdfUrl: "/pdfs/zad-al-maad.pdf",
  },
  {
    id: "12",
    title: "\u0645\u062D\u0645\u062F \u0639\u0631\u0628\u06CC \uFDFA (Muhammad Arabi)",
    slug: "muhammad-arabi-urdu",
    author: "\u0646\u0639\u06CC\u0645 \u0635\u062F\u06CC\u0642\u06CC (Naeem Siddiqui)",
    description:
      "A beautifully written Urdu account of the Prophet's life focusing on his character traits, diplomatic wisdom, and the spiritual renaissance he brought to the world.",
    language: "urdu",
    language_native: "\u0627\u0631\u062F\u0648",
    category: "Seerat",
    coverImage: "/images/books/muhammad-arabi.jpg",
    featured: false,
    rating: 4.5,
    publisher: "Islamic Publications",
    publishedDate: "2018",
    pages: 420,
    subjects: ["\u0646\u0628\u06CC \u06A9\u0631\u06CC\u0645", "\u0633\u06CC\u0631\u062A", "\u06A9\u0631\u062F\u0627\u0631"],
    formats: ["pdf", "text"],
    pdfUrl: "/pdfs/muhammad-arabi.pdf",
  },
];

export const audiobookGenres = [
  "Quran",
  "Hadith",
  "Islamic History",
  "Islamic Studies",
  "Spirituality",
  "Tafsir",
  "Fiqh",
  "Biography",
];

export const audiobooksData: Audiobook[] = [
  {
    id: "a1",
    title: "Quran Recitation - Surah Al-Fatiha",
    slug: "quran-surah-al-fatiha",
    narrator: "Mishary Alafasy",
    author: "Mishary Alafasy",
    description:
      "Beautiful recitation of Surah Al-Fatiha with translation and explanation for deeper understanding of this essential Quranic chapter.",
    language: "english",
    language_native: "English",
    genre: "Quran",
    coverImage: "/images/audiobooks/quran-fatiha.jpg",
    audioUrl: "/audio/quran-fatiha.mp3",
    duration: 12,
    featured: true,
    rating: 4.9,
    publisher: "Quran Recordings",
    subjects: ["Quran", "Recitation", "Surah Al-Fatiha"],
    formats: ["mp3", "m4b"],
  },
  {
    id: "a2",
    title: "Islamic History: The Golden Age",
    slug: "islamic-history-golden-age",
    narrator: "Dr. Jonathan Brown",
    author: "Dr. Jonathan Brown",
    description:
      "An in-depth exploration of Islamic civilization during its peak period, covering scientific, cultural, and political achievements.",
    language: "english",
    language_native: "English",
    genre: "Islamic History",
    coverImage: "/images/audiobooks/history.jpg",
    audioUrl: "/audio/islamic-history.mp3",
    duration: 45,
    featured: true,
    rating: 4.7,
    publisher: "Islamic Audiobooks Press",
    subjects: ["Islamic History", "Civilization", "Science"],
    formats: ["mp3", "m4b"],
  },
  {
    id: "a3",
    title: "Daily Duas for Beginners",
    slug: "daily-duas-beginners",
    narrator: "Yassir Qadhi",
    author: "Yassir Qadhi",
    description:
      "Learn essential Muslim prayers and supplications with proper pronunciation and understanding of their meanings and significance.",
    language: "english",
    language_native: "English",
    genre: "Spirituality",
    coverImage: "/images/audiobooks/duas.jpg",
    audioUrl: "/audio/duas.mp3",
    duration: 30,
    featured: true,
    rating: 4.8,
    publisher: "AlMaghrib Institute",
    subjects: ["Duas", "Spirituality", "Islamic Guidance"],
    formats: ["mp3", "m4b"],
  },
  {
    id: "a4",
    title: "Women in Islam",
    slug: "women-in-islam",
    narrator: "Dalia Mogahed",
    author: "Dalia Mogahed",
    description:
      "An honest discussion on the role, rights, and contributions of women in Islamic society, addressing misconceptions and celebrating Islamic feminism.",
    language: "english",
    language_native: "English",
    genre: "Islamic Studies",
    coverImage: "/images/audiobooks/women.jpg",
    audioUrl: "/audio/women-islam.mp3",
    duration: 52,
    featured: false,
    rating: 4.6,
    publisher: "Islamic Audiobooks Press",
    subjects: ["Women in Islam", "Rights", "Gender Studies"],
    formats: ["mp3"],
  },
  {
    id: "a5",
    title: "Understanding Islamic Finance",
    slug: "understanding-islamic-finance",
    narrator: "Mohammad Iqbal",
    author: "Mohammad Iqbal",
    description:
      "A comprehensive introduction to Islamic financing principles, their applications in modern banking, and how they differ from conventional finance.",
    language: "english",
    language_native: "English",
    genre: "Islamic Studies",
    coverImage: "/images/audiobooks/finance.jpg",
    audioUrl: "/audio/islamic-finance.mp3",
    duration: 38,
    featured: true,
    rating: 4.7,
    publisher: "Islamic Finance Institute",
    subjects: ["Islamic Finance", "Banking", "Economics"],
    formats: ["mp3", "m4b"],
  },
  {
    id: "a6",
    title: "Tafsir Surah Al-Kahf",
    slug: "tafsir-surah-al-kahf",
    narrator: "Nouman Ali Khan",
    author: "Nouman Ali Khan",
    description:
      "Detailed tafsir (commentary) of Surah Al-Kahf, exploring the stories, lessons, and spiritual guidance contained in this beloved chapter of the Quran.",
    language: "english",
    language_native: "English",
    genre: "Tafsir",
    coverImage: "/images/audiobooks/tafsir-kahf.jpg",
    audioUrl: "/audio/tafsir-kahf.mp3",
    duration: 65,
    featured: true,
    rating: 4.9,
    publisher: "Bayyinah Institute",
    subjects: ["Tafsir", "Quran", "Surah Al-Kahf"],
    formats: ["mp3", "m4b"],
  },
  {
    id: "a7",
    title: "Sahih Bukhari \u2014 Selected Hadith",
    slug: "sahih-bukhari-selected",
    narrator: "Dr. Bilal Philips",
    author: "Dr. Bilal Philips",
    description:
      "A curated selection of hadith from Sahih Bukhari with clear explanations and context, making the Prophet's teachings accessible to modern listeners.",
    language: "english",
    language_native: "English",
    genre: "Hadith",
    coverImage: "/images/audiobooks/bukhari-audio.jpg",
    audioUrl: "/audio/bukhari-selected.mp3",
    duration: 48,
    featured: false,
    rating: 4.7,
    publisher: "Islamic Audiobooks Press",
    subjects: ["Hadith", "Sahih Bukhari", "Prophet Muhammad"],
    formats: ["mp3"],
  },
  {
    id: "a8",
    title: "Fiqh of Salah (Prayer)",
    slug: "fiqh-of-salah",
    narrator: "Yasmin Mogahed",
    author: "Yasmin Mogahed",
    description:
      "A comprehensive audio guide to the fiqh (jurisprudence) of Salah, covering the conditions, pillars, and common mistakes in prayer.",
    language: "english",
    language_native: "English",
    genre: "Fiqh",
    coverImage: "/images/audiobooks/fiqh-salah.jpg",
    audioUrl: "/audio/fiqh-salah.mp3",
    duration: 42,
    featured: true,
    rating: 4.6,
    publisher: "AlMaghrib Institute",
    subjects: ["Fiqh", "Salah", "Islamic Worship"],
    formats: ["mp3", "m4b"],
  },
];

// Legacy categories export — now points to audiobook genres
export const categories = audiobookGenres;

export const languages = [
  { code: "english", label: "English" },
  { code: "urdu", label: "\u0627\u0631\u062F\u0648" },
  { code: "arabic", label: "\u0627\u0644\u0639\u0631\u0628\u064A\u0629" },
  { code: "hindi", label: "\u0939\u093F\u0928\u094D\u0926\u0940" },
];
