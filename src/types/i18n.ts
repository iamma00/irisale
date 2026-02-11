export type Language = "en" | "ur" | "ar";

export interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

export const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.books": "Books",
    "nav.audiobooks": "Audiobooks",
    "nav.categories": "Categories",
    "nav.search": "Search",
    "nav.contribute": "Contribute",
    "nav.about": "About",
    "nav.contact": "Contact",

    // Search
    "search.placeholder": "Search books, authors, categories...",
    "search.advanced": "Advanced Search",
    "search.results": "Search Results",
    "search.noResults": "No books found",

    // Book Details
    "book.author": "Author",
    "book.publisher": "Publisher",
    "book.published": "Published",
    "book.pages": "Pages",
    "book.isbn": "ISBN",
    "book.language": "Language",
    "book.category": "Category",
    "book.rating": "Rating",
    "book.description": "Description",
    "book.readOnline": "Read Online",
    "book.borrow": "Borrow",
    "book.download": "Download",
    "book.relatedBooks": "Related Books",
    "book.metadata": "Book Information",

    // Library
    "library.openLibrary": "Open Islamic Library",
    "library.browse": "Browse Collection",
    "library.totalBooks": "Total Books",
    "library.languages": "Languages",
    "library.categories": "Categories",
    "library.latestAdditions": "Latest Additions",
    "library.popularBooks": "Popular Books",
    "library.featuredSeerat": "Featured Seerat",
    "library.magazines": "Islamic Magazines",

    // Archive
    "archive.metadata": "Archive Information",
    "archive.subjects": "Subjects",
    "archive.availableFormats": "Available Formats",
    "archive.pdf": "PDF",
    "archive.epub": "EPUB",
    "archive.text": "Full Text",
    "archive.borrowLimit": "Borrow Limit: 14 days",

    // Categories
    "category.seerat": "Seerat (Prophet's Biography)",
    "category.quran": "Quran",
    "category.hadith": "Hadith",
    "category.tafsir": "Tafsir",
    "category.fiqh": "Islamic Jurisprudence",
    "category.aqeedah": "Islamic Belief",
    "category.history": "Islamic History",
    "category.magazines": "Islamic Magazines",

    // Contribute
    "contribute.title": "Contribute",
    "contribute.description": "Help build our Islamic library",
  },
  ur: {
    // Navigation
    "nav.home": "گھر",
    "nav.books": "کتابیں",
    "nav.audiobooks": "آڈیو بکس",
    "nav.categories": "زمرہ جات",
    "nav.search": "تلاش",
    "nav.contribute": "حصہ ڈالیں",
    "nav.about": "ہمارے بارے میں",
    "nav.contact": "رابطہ",

    // Search
    "search.placeholder": "کتابیں، مصنفین، زمرہ جات تلاش کریں...",
    "search.advanced": "اعلیٰ تلاش",
    "search.results": "تلاش کے نتائج",
    "search.noResults": "کوئی کتاب نہیں ملی",

    // Book Details
    "book.author": "مصنف",
    "book.publisher": "ناشر",
    "book.published": "شائع",
    "book.pages": "صفحات",
    "book.isbn": "ISBN",
    "book.language": "زبان",
    "book.category": "زمرہ",
    "book.rating": "درجہ بندی",
    "book.description": "تفصیل",
    "book.readOnline": "آن لائن پڑھیں",
    "book.borrow": "قرض لیں",
    "book.download": "ڈاؤن لوڈ کریں",
    "book.relatedBooks": "متعلقہ کتابیں",
    "book.metadata": "کتاب کی معلومات",

    // Library
    "library.openLibrary": "کھلا اسلامی لائبریری",
    "library.browse": "مجموعہ براؤز کریں",
    "library.totalBooks": "کل کتابیں",
    "library.languages": "زبانیں",
    "library.categories": "زمرہ جات",
    "library.latestAdditions": "حالیہ اضافے",
    "library.popularBooks": "مشہور کتابیں",
    "library.featuredSeerat": "منتخب سیرت",
    "library.magazines": "اسلامی رسالے",

    // Archive
    "archive.metadata": "آرکائو کی معلومات",
    "archive.subjects": "موضوعات",
    "archive.availableFormats": "دستیاب فارمیٹس",
    "archive.pdf": "PDF",
    "archive.epub": "EPUB",
    "archive.text": "مکمل ٹیکسٹ",
    "archive.borrowLimit": "قرض کی حد: 14 دن",

    // Categories
    "category.seerat": "سیرت (نبی کی حیات)",
    "category.quran": "قرآن",
    "category.hadith": "حدیث",
    "category.tafsir": "تفسیر",
    "category.fiqh": "اسلامی فقہ",
    "category.aqeedah": "اسلامی عقیدہ",
    "category.history": "اسلامی تاریخ",
    "category.magazines": "اسلامی رسالے",

    // Contribute
    "contribute.title": "حصہ ڈالیں",
    "contribute.description": "ہماری اسلامی لائبریری بنانے میں مدد کریں",
  },
  ar: {
    // Navigation
    "nav.home": "الرئيسية",
    "nav.books": "الكتب",
    "nav.audiobooks": "الكتب الصوتية",
    "nav.categories": "الفئات",
    "nav.search": "البحث",
    "nav.contribute": "المساهمة",
    "nav.about": "عن",
    "nav.contact": "اتصل",

    // Search
    "search.placeholder": "ابحث عن الكتب والمؤلفين والفئات...",
    "search.advanced": "بحث متقدم",
    "search.results": "نتائج البحث",
    "search.noResults": "لم يتم العثور على كتب",

    // Book Details
    "book.author": "المؤلف",
    "book.publisher": "الناشر",
    "book.published": "منشور",
    "book.pages": "الصفحات",
    "book.isbn": "ISBN",
    "book.language": "اللغة",
    "book.category": "الفئة",
    "book.rating": "التقييم",
    "book.description": "الوصف",
    "book.readOnline": "اقرأ أونلاين",
    "book.borrow": "استعير",
    "book.download": "تحميل",
    "book.relatedBooks": "الكتب ذات الصلة",
    "book.metadata": "معلومات الكتاب",

    // Library
    "library.openLibrary": "مكتبة إسلامية مفتوحة",
    "library.browse": "استعرض المجموعة",
    "library.totalBooks": "إجمالي الكتب",
    "library.languages": "اللغات",
    "library.categories": "الفئات",
    "library.latestAdditions": "آخر الإضافات",
    "library.popularBooks": "الكتب الشهيرة",
    "library.featuredSeerat": "السيرة المميزة",
    "library.magazines": "المجلات الإسلامية",

    // Archive
    "archive.metadata": "معلومات الأرشيف",
    "archive.subjects": "الموضوعات",
    "archive.availableFormats": "التنسيقات المتاحة",
    "archive.pdf": "PDF",
    "archive.epub": "EPUB",
    "archive.text": "النص الكامل",
    "archive.borrowLimit": "حد الاستعارة: 14 يومًا",

    // Categories
    "category.seerat": "السيرة النبوية",
    "category.quran": "القرآن",
    "category.hadith": "الحديث",
    "category.tafsir": "التفسير",
    "category.fiqh": "الفقه الإسلامي",
    "category.aqeedah": "العقيدة الإسلامية",
    "category.history": "التاريخ الإسلامي",
    "category.magazines": "المجلات الإسلامية",

    // Contribute
    "contribute.title": "المساهمة",
    "contribute.description": "ساعد في بناء مكتبتنا الإسلامية",
  },
};
