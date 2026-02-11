export interface Book {
  id: string;
  title: string;
  slug: string;
  author: string;
  description: string;
  language: "urdu" | "english" | "hindi" | "arabic";
  category: string;
  coverImage: string;
  featured: boolean;
  rating?: number;
  // Archive.org style metadata
  isbn?: string;
  publisher?: string;
  publishedDate?: string;
  pages?: number;
  subjects?: string[];
  formats?: ("pdf" | "epub" | "text")[];
  edition?: string;
  language_native?: string; // Display language name in native script
}

export interface Audiobook {
  id: string;
  title: string;
  slug: string;
  author: string;
  description: string;
  language: "urdu" | "english" | "hindi" | "arabic";
  category: string;
  coverImage: string;
  audioUrl: string;
  duration: number; // in minutes
  featured: boolean;
  rating?: number;
  // Archive.org style metadata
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
    title: "The Quran: A Translation",
    slug: "the-quran-translation",
    author: "Abdullah Yusuf Ali",
    description:
      "A comprehensive translation of the Quran with detailed explanations and scholarly notes for contemporary readers seeking to understand Islamic teachings.",
    language: "english",
    language_native: "English",
    category: "Quran",
    coverImage: "/images/books/quran.jpg",
    featured: true,
    rating: 4.8,
    isbn: "978-9960898647",
    publisher: "Islamic Book Trust",
    publishedDate: "2002",
    pages: 1440,
    subjects: ["Quran", "Translation", "Islamic Studies"],
    formats: ["pdf", "epub", "text"],
  },
  {
    id: "2",
    title: "Sahih Al-Bukhari",
    slug: "sahih-al-bukhari",
    author: "Muhammad Al-Bukhari",
    description:
      "One of the most authentic collections of hadith, containing thousands of well-verified narrations of the Prophet Muhammad's teachings and practices.",
    language: "english",
    language_native: "English",
    category: "Hadith",
    coverImage: "/images/books/bukhari.jpg",
    featured: true,
    rating: 4.9,
    isbn: "978-1870570050",
    publisher: "Al-Saadawi Publications",
    publishedDate: "1997",
    pages: 1520,
    subjects: ["Hadith", "Islamic Jurisprudence", "Prophet Muhammad"],
    formats: ["pdf", "epub", "text"],
  },
  {
    id: "3",
    title: "Islamic Philosophy: An Introduction",
    slug: "islamic-philosophy-introduction",
    author: "Dr. Ali Shariati",
    description:
      "An exploration of Islamic thought, examining the philosophical foundations and interconnection between spirituality and intellectual inquiry in Islamic tradition.",
    language: "english",
    language_native: "English",
    category: "Philosophy",
    coverImage: "/images/books/philosophy.jpg",
    featured: false,
    rating: 4.5,
    isbn: "978-0933782128",
    publisher: "Mizan Press",
    publishedDate: "1996",
    pages: 240,
    subjects: ["Islamic Philosophy", "Spirituality", "Islamic Thought"],
    formats: ["pdf", "epub"],
  },
  {
    id: "4",
    title: "Fiqh As-Sunnah",
    slug: "fiqh-as-sunnah",
    author: "Sayyid Sabiq",
    description:
      "A comprehensive guide to Islamic jurisprudence based on the Sunnah, covering practical aspects of Muslim daily life and worship.",
    language: "english",
    language_native: "English",
    category: "Fiqh",
    coverImage: "/images/books/fiqh.jpg",
    featured: true,
    rating: 4.7,
    isbn: "978-9960898547",
    publisher: "American Trust Publications",
    publishedDate: "2003",
    pages: 890,
    subjects: ["Islamic Law", "Jurisprudence", "Worship"],
    formats: ["pdf", "epub", "text"],
  },
  {
    id: "5",
    title: "Tafsir Ibn Kathir",
    slug: "tafsir-ibn-kathir",
    author: "Ismail ibn Kathir",
    description:
      "One of the most widely respected and comprehensive Quranic commentary works, providing detailed explanations of each verse.",
    language: "english",
    language_native: "English",
    category: "Tafsir",
    coverImage: "/images/books/tafsir.jpg",
    featured: true,
    rating: 4.8,
    isbn: "978-9960890024",
    publisher: "Darussalam Publishers",
    publishedDate: "2008",
    pages: 2400,
    subjects: ["Tafsir", "Quran Commentary", "Islamic Studies"],
    formats: ["pdf", "text"],
  },
  {
    id: "6",
    title: "The Life of Muhammad",
    slug: "the-life-of-muhammad",
    author: "Muhammad Husayn Haykal",
    description:
      "A biographical account of the Prophet Muhammad's life, examining his character, teachings, and the transformation he brought to Arabia.",
    language: "english",
    language_native: "English",
    category: "Seerat",
    coverImage: "/images/books/biography.jpg",
    featured: false,
    rating: 4.6,
    isbn: "978-9960898134",
    publisher: "Islamic Book Trust",
    publishedDate: "2005",
    pages: 580,
    subjects: ["Prophet Muhammad", "Biography", "Islamic History"],
    formats: ["pdf", "epub"],
  },
  {
    id: "7",
    title: "Ar-Raheeq Al-Makhtum (The Sealed Nectar)",
    slug: "ar-raheeq-al-makhtum",
    author: "Safi-ur-Rahman al-Mubarakpuri",
    description:
      "Award-winning biography of Prophet Muhammad (PBUH), covering his life from birth to death with authentic references and historical context.",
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
  },
  {
    id: "8",
    title: "سیرت النبی (Seerat-un-Nabi)",
    slug: "seerat-un-nabi-urdu",
    author: "Shibli Nomani & Sulaiman Nadvi",
    description:
      "Comprehensive Urdu biography of Prophet Muhammad covering all aspects of his life, society, and the message of Islam.",
    language: "urdu",
    language_native: "اردو",
    category: "Seerat",
    coverImage: "/images/books/seerat-nabi.jpg",
    featured: true,
    rating: 4.9,
    publisher: "Idara Shibli",
    publishedDate: "2010",
    pages: 850,
    subjects: ["نبی کریم", "سیرت", "اسلامی تاریخ"],
    formats: ["pdf", "text"],
  },
  {
    id: "9",
    title: "رسالہ تجدید دین (Risalah-e-Tajdeed-e-Din)",
    slug: "risalah-tajdeed-urdu",
    author: "شاہ ولی اللہ",
    description:
      "Classical Urdu treatise on the renewal of Islamic thought and its application in modern times.",
    language: "urdu",
    language_native: "اردو",
    category: "Islamic Studies",
    coverImage: "/images/books/tajdeed.jpg",
    featured: true,
    rating: 4.7,
    publisher: "Noor Publications",
    publishedDate: "2015",
    pages: 320,
    subjects: ["اسلامی فکر", "تجدید دین", "معاصر اسلام"],
    formats: ["pdf"],
  },
  {
    id: "10",
    title: "تفہیم القرآن (Tafheem ul Quran)",
    slug: "tafheem-ul-quran-urdu",
    author: "ابو الاعلیٰ مودودی",
    description:
      "Comprehensive Urdu exegesis of the Quran with modern perspectives and detailed explanations of Islamic concepts and values.",
    language: "urdu",
    language_native: "اردو",
    category: "Tafsir",
    coverImage: "/images/books/tafheem.jpg",
    featured: true,
    rating: 4.8,
    publisher: "Islamic Publications",
    publishedDate: "2008",
    pages: 2200,
    subjects: ["تفسیر", "قرآن", "اسلامی فکر"],
    formats: ["pdf", "text"],
  },
  {
    id: "11",
    title: "Monthly Bayyinat Magazine",
    slug: "bayyinat-magazine",
    author: "Various Authors",
    description:
      "Monthly Islamic magazine covering contemporary issues, religious guidance, and scholarly articles on various Islamic topics.",
    language: "urdu",
    language_native: "اردو",
    category: "Islamic Magazines",
    coverImage: "/images/magazines/bayyinat.jpg",
    featured: true,
    rating: 4.5,
    publisher: "Bayyinat Publications",
    subjects: ["اسلامی رسالہ", "معاصر موضوعات"],
    formats: ["pdf"],
  },
  {
    id: "12",
    title: "Al-Furqan Magazine",
    slug: "al-furqan-magazine",
    author: "Various Scholars",
    description:
      "Monthly Islamic magazine providing religious guidance, Quranic tafsir, hadith explanations, and contemporary Islamic articles.",
    language: "urdu",
    language_native: "اردو",
    category: "Islamic Magazines",
    coverImage: "/images/magazines/furqan.jpg",
    featured: true,
    rating: 4.6,
    publisher: "Al-Furqan Academy",
    subjects: ["تفسیر", "حدیث", "اسلامی مسائل"],
    formats: ["pdf"],
  },
  {
    id: "13",
    title: "Muhammad: His Life Based on Earliest Sources",
    slug: "muhammad-earliest-sources",
    author: "Martin Lings",
    description:
      "A biographical account based on eighth and ninth-century Arabic sources, presenting the Prophet's life story in a compelling narrative form.",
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
  },
  {
    id: "14",
    title: "Introduction to Islamic Law",
    slug: "introduction-islamic-law",
    author: "Dr. Abdulaziz Sachedina",
    description:
      "Comprehensive introduction to the principles and sources of Islamic law, exploring its historical development and contemporary applications.",
    language: "english",
    language_native: "English",
    category: "Fiqh",
    coverImage: "/images/books/intro-law.jpg",
    featured: false,
    rating: 4.5,
    isbn: "978-1860643919",
    publisher: "Oneworld Publications",
    publishedDate: "2003",
    pages: 280,
    subjects: ["Islamic Law", "Jurisprudence", "Sharia"],
    formats: ["pdf", "epub"],
  },
  {
    id: "15",
    title: "حدیقة الصالحین (Hadiqat-us-Salihin)",
    slug: "hadiqat-salihin-arabic",
    author: "ابو زکریا یحیی بن شرف النووی",
    description:
      "Classical Arabic compilation of Quranic verses and ahadith on virtues and ethics, a spiritual guide for believers.",
    language: "arabic",
    language_native: "العربية",
    category: "Hadith",
    coverImage: "/images/books/hadiqat.jpg",
    featured: true,
    rating: 4.7,
    publisher: "Dar Al-Kutub Al-Ilmiyah",
    publishedDate: "2012",
    pages: 520,
    subjects: ["حديث", "أخلاق", "روحانيات"],
    formats: ["pdf", "text"],
  },
  {
    id: "16",
    title: "الكامل في التاريخ (Al-Kamil Fi Al-Tarikh)",
    slug: "al-kamil-fi-tarikh-arabic",
    author: "ابن الاثیر",
    description:
      "Comprehensive Arabic history of Islam and Islamic civilization, covering all major events and figures.",
    language: "arabic",
    language_native: "العربية",
    category: "Islamic History",
    coverImage: "/images/books/kamil-tarikh.jpg",
    featured: true,
    rating: 4.6,
    publisher: "Dar Ihya Al-Turath",
    publishedDate: "2008",
    pages: 1850,
    subjects: ["تاریخ", "اسلام", "حضارة"],
    formats: ["pdf"],
  },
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
    category: "Quran",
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
    category: "Islamic History",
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
    category: "Spirituality",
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
    category: "Islamic Studies",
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
    category: "Islamic Studies",
    coverImage: "/images/audiobooks/finance.jpg",
    audioUrl: "/audio/islamic-finance.mp3",
    duration: 38,
    featured: true,
    rating: 4.7,
    publisher: "Islamic Finance Institute",
    subjects: ["Islamic Finance", "Banking", "Economics"],
    formats: ["mp3", "m4b"],
  },
];

export const categories = [
  "Seerat", // Biography of Prophet - featured prominently
  "Islamic Magazines",
  "Hadith",
  "Quran",
  "Tafsir",
  "Islamic Studies",
  "Fiqh",
  "Aqeedah",
  "Islamic History",
  "Biography",
  "Philosophy",
  "Self Help",
  "Children",
];

export const languages = [
  { code: "english", label: "English" },
  { code: "urdu", label: "اردو" },
  { code: "arabic", label: "العربية" },
  { code: "hindi", label: "हिन्दी" },
];
