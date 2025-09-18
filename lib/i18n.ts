export const translations = {
  en: {
    // Navigation
    homework: "Homework",
    chapters: "Chapters",
    practice: "Practice",
    back: "Back",

    // Login
    enterClassCode: "Enter Class Code",
    scanQR: "Scan QR Code",
    login: "Login",

    // Homework
    noHomework: "No homework found for today.",
    dueDate: "Due",
    pages: "Pages",
    notes: "Notes",

    // Chapters
    selectSubject: "Select Subject",
    showCitations: "Show Citations",

    // Practice
    correct: "Correct!",
    tryAgain: "Try Again",
    askTutor: "Ask the Tutor",

    // LLM Panel
    askQuestion: "What would you like to ask?",
    send: "Send",
    speakAnswer: "Speak Answer",

    // General
    loading: "Loading...",
    error: "Something went wrong",
    // Entitlements
    unlock: "Unlock for 2 KWD",
    confirmPurchase: "Confirm purchase (demo)",
    lockedTooltip: "Locked — purchase to unlock",
    showLocked: "Show locked",
  },
  ar: {
    // Navigation
    homework: "الواجب",
    chapters: "الفصول",
    practice: "التدريب",
    back: "رجوع",

    // Login
    enterClassCode: "أدخل رمز الفصل",
    scanQR: "مسح رمز الاستجابة السريعة",
    login: "تسجيل الدخول",

    // Homework
    noHomework: "لا يوجد واجب لليوم.",
    dueDate: "موعد التسليم",
    pages: "الصفحات",
    notes: "ملاحظات",

    // Chapters
    selectSubject: "اختر المادة",
    showCitations: "إظهار المراجع",

    // Practice
    correct: "صحيح!",
    tryAgain: "حاول مرة أخرى",
    askTutor: "اسأل المعلم",

    // LLM Panel
    askQuestion: "ماذا تريد أن تسأل؟",
    send: "إرسال",
    speakAnswer: "نطق الإجابة",

    // General
    loading: "جاري التحميل...",
    error: "حدث خطأ ما",
    // Entitlements
    unlock: "افتح مقابل ٢ د.ك",
    confirmPurchase: "تأكيد الشراء (تجريبي)",
    lockedTooltip: "مقفل — اشترِ لفتح",
    showLocked: "عرض المقفل",
  },
}

export type Language = keyof typeof translations
export type TranslationKey = keyof typeof translations.en

export function getTranslation(key: TranslationKey, lang: Language): string {
  return translations[lang][key] || translations.en[key]
}
