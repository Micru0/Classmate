export interface Student {
  id: string
  name: string
  classCode: string
  preferredLanguage: "en" | "ar"
}

export interface Subject {
  id: string
  name: string
  nameAr: string
  icon: string
  color: string
}

export interface Textbook {
  id: string
  subjectId: string
  title: string
  titleAr: string
  edition: string
  year: number
}

export interface Chapter {
  id: string
  textbookId: string
  index: number
  title: string
  titleAr: string
  imageUrl?: string
  videoUrl?: string
  videoTitle?: string
  videoTitleAr?: string
}

export interface Citation {
  id: string
  chapterId: string
  pageStart: number
  pageEnd: number
  snippet: string
  snippetAr: string
}

export interface Homework {
  id: string
  subjectId: string
  title: string
  titleAr: string
  dueDateISO: string
  pages: string
  notes: string
  notesAr: string
  videoUrl?: string
  videoTitle?: string
  videoTitleAr?: string
}

export interface PracticeItem {
  id: string
  chapterId: string
  type: "mcq" | "short"
  prompt: string
  promptAr: string
  options?: string[]
  optionsAr?: string[]
  answer: string
  answerAr: string
  explanation: string
  explanationAr: string
  citationId?: string
  videoUrl?: string
  videoTitle?: string
  videoTitleAr?: string
}

// Mock data
export const mockStudent: Student = {
  id: "1",
  name: "أحمد محمد",
  classCode: "CLASS123",
  preferredLanguage: "ar",
}

export const mockSubjects: Subject[] = [
  {
    id: "1",
    name: "Mathematics",
    nameAr: "الرياضيات",
    icon: "🔢",
    color: "#6C5CE7",
  },
  {
    id: "2",
    name: "Science",
    nameAr: "العلوم",
    icon: "🔬",
    color: "#06D6A0",
  },
  {
    id: "3",
    name: "Arabic",
    nameAr: "اللغة العربية",
    icon: "📚",
    color: "#FFB703",
  },
  {
    id: "4",
    name: "English",
    nameAr: "اللغة الإنجليزية",
    icon: "🌍",
    color: "#00C2FF",
  },
  {
    id: "5",
    name: "History",
    nameAr: "التاريخ",
    icon: "🏛️",
    color: "#8B5A2B",
  },
  {
    id: "6",
    name: "Geography",
    nameAr: "الجغرافيا",
    icon: "🌍",
    color: "#2E8B57",
  },
]

export const mockHomework: Homework[] = [
  {
    id: "1",
    subjectId: "1",
    title: "Algebra Practice",
    titleAr: "تمارين الجبر",
    dueDateISO: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
    pages: "Pages 45-47",
    notes: "Complete exercises 1-15",
    notesAr: "أكمل التمارين من 1 إلى 15",
    videoUrl: "/placeholder-video.mp4",
    videoTitle: "Algebra Basics Explained",
    videoTitleAr: "شرح أساسيات الجبر",
  },
  {
    id: "2",
    subjectId: "2",
    title: "Plant Biology",
    titleAr: "علم النبات",
    dueDateISO: new Date(Date.now() + 172800000).toISOString(), // Day after tomorrow
    pages: "Chapter 3",
    notes: "Read and answer questions at the end",
    notesAr: "اقرأ وأجب على الأسئلة في النهاية",
  },
  {
    id: "3",
    subjectId: "3",
    title: "Poetry Analysis",
    titleAr: "تحليل الشعر",
    dueDateISO: new Date(Date.now() + 259200000).toISOString(), // 3 days
    pages: "Pages 22-25",
    notes: "Analyze the poem and identify literary devices",
    notesAr: "حلل القصيدة وحدد الأساليب الأدبية",
  },
  {
    id: "4",
    subjectId: "4",
    title: "Grammar Exercises",
    titleAr: "تمارين القواعد",
    dueDateISO: new Date(Date.now() + 345600000).toISOString(), // 4 days
    pages: "Unit 5",
    notes: "Complete past tense exercises",
    notesAr: "أكمل تمارين الزمن الماضي",
    videoUrl: "/placeholder-video.mp4",
    videoTitle: "Past Tense Grammar",
    videoTitleAr: "قواعد الزمن الماضي",
  },
]

export const mockTextbooks: Textbook[] = [
  {
    id: "1",
    subjectId: "1",
    title: "Mathematics Grade 7",
    titleAr: "الرياضيات الصف السابع",
    edition: "2nd Edition",
    year: 2023,
  },
  {
    id: "2",
    subjectId: "2",
    title: "Science Fundamentals",
    titleAr: "أساسيات العلوم",
    edition: "1st Edition",
    year: 2023,
  },
  {
    id: "3",
    subjectId: "3",
    title: "Arabic Literature",
    titleAr: "الأدب العربي",
    edition: "3rd Edition",
    year: 2023,
  },
  {
    id: "4",
    subjectId: "4",
    title: "English Grammar & Composition",
    titleAr: "قواعد اللغة الإنجليزية والتأليف",
    edition: "2nd Edition",
    year: 2023,
  },
  {
    id: "5",
    subjectId: "5",
    title: "World History",
    titleAr: "التاريخ العالمي",
    edition: "1st Edition",
    year: 2023,
  },
  {
    id: "6",
    subjectId: "6",
    title: "Physical Geography",
    titleAr: "الجغرافيا الطبيعية",
    edition: "2nd Edition",
    year: 2023,
  },
  {
    id: "7",
    subjectId: "1",
    title: "Advanced Mathematics",
    titleAr: "الرياضيات المتقدمة",
    edition: "1st Edition",
    year: 2023,
  },
  {
    id: "8",
    subjectId: "3",
    title: "Modern Arabic Literature",
    titleAr: "الأدب العربي الحديث",
    edition: "1st Edition",
    year: 2024,
  },
]

export const mockChapters: Chapter[] = [
  {
    id: "1",
    textbookId: "1",
    index: 1,
    title: "What is 2x + 3 = 7?",
    titleAr: "ما هو 2س + 3 = 7؟",
    imageUrl: "/images/classmatebook2.png",
    videoUrl: "/placeholder-video.mp4",
    videoTitle: "Solving Linear Equations Step by Step",
    videoTitleAr: "حل المعادلات الخطية خطوة بخطوة",
  },
  {
    id: "2",
    textbookId: "1",
    index: 2,
    title: "Linear Equations",
    titleAr: "المعادلات الخطية",
    imageUrl: "/images/classmatebook1.png",
  },
  {
    id: "3",
    textbookId: "2",
    index: 1,
    title: "Plant Structure",
    titleAr: "تركيب النبات",
    videoUrl: "/placeholder-video.mp4",
    videoTitle: "Parts of a Plant",
    videoTitleAr: "أجزاء النبات",
  },
  {
    id: "4",
    textbookId: "1",
    index: 3,
    title: "Quadratic Equations",
    titleAr: "المعادلات التربيعية",
    imageUrl: "/images/classmatebook3.png",
  },
  {
    id: "5",
    textbookId: "1",
    index: 4,
    title: "Fractions and Decimals",
    titleAr: "الكسور والأعداد العشرية",
  },
  {
    id: "6",
    textbookId: "7",
    index: 1,
    title: "Geometry Basics",
    titleAr: "أساسيات الهندسة",
    videoUrl: "/placeholder-video.mp4",
    videoTitle: "Introduction to Geometry",
    videoTitleAr: "مقدمة في الهندسة",
  },
  {
    id: "7",
    textbookId: "7",
    index: 2,
    title: "Triangles and Angles",
    titleAr: "المثلثات والزوايا",
  },
  {
    id: "8",
    textbookId: "2",
    index: 2,
    title: "Animal Kingdom",
    titleAr: "المملكة الحيوانية",
    videoUrl: "/placeholder-video.mp4",
    videoTitle: "Animal Kingdom Overview",
    videoTitleAr: "نظرة عامة على المملكة الحيوانية",
  },
  {
    id: "9",
    textbookId: "2",
    index: 3,
    title: "States of Matter",
    titleAr: "حالات المادة",
  },
  {
    id: "10",
    textbookId: "2",
    index: 4,
    title: "Solar System",
    titleAr: "النظام الشمسي",
    videoUrl: "/placeholder-video.mp4",
    videoTitle: "Understanding the Solar System",
    videoTitleAr: "فهم النظام الشمسي",
  },
  {
    id: "11",
    textbookId: "3",
    index: 1,
    title: "Classical Poetry",
    titleAr: "الشعر الكلاسيكي",
    imageUrl: "/images/classmatebook7.jpeg",
  },
  {
    id: "12",
    textbookId: "3",
    index: 2,
    title: "Modern Literature",
    titleAr: "الأدب الحديث",
    imageUrl: "/images/classmatebook8.jpeg",
  },
  {
    id: "13",
    textbookId: "3",
    index: 3,
    title: "Grammar Rules",
    titleAr: "قواعد النحو",
    videoUrl: "/placeholder-video.mp4",
    videoTitle: "Arabic Grammar Rules",
    videoTitleAr: "قواعد النحو العربي",
  },
  {
    id: "14",
    textbookId: "4",
    index: 1,
    title: "Present Tense",
    titleAr: "زمن المضارع",
    imageUrl: "/images/classmatebook4.png",
  },
  {
    id: "15",
    textbookId: "4",
    index: 2,
    title: "Past Tense",
    titleAr: "زمن الماضي",
  },
  {
    id: "16",
    textbookId: "4",
    index: 3,
    title: "Future Tense",
    titleAr: "زمن المستقبل",
  },
  {
    id: "17",
    textbookId: "4",
    index: 4,
    title: "Reading Comprehension",
    titleAr: "فهم المقروء",
    imageUrl: "/images/classmatebook5.png",
    videoUrl: "/placeholder-video.mp4",
    videoTitle: "English Reading Comprehension",
    videoTitleAr: "فهم المقروء الإنجليزي",
  },
  {
    id: "18",
    textbookId: "5",
    index: 1,
    title: "Ancient Civilizations",
    titleAr: "الحضارات القديمة",
    videoUrl: "/placeholder-video.mp4",
    videoTitle: "Ancient Civilizations Overview",
    videoTitleAr: "نظرة عامة على الحضارات القديمة",
  },
  {
    id: "19",
    textbookId: "5",
    index: 2,
    title: "Medieval Period",
    titleAr: "العصور الوسطى",
  },
  {
    id: "20",
    textbookId: "5",
    index: 3,
    title: "Industrial Revolution",
    titleAr: "الثورة الصناعية",
  },
  {
    id: "21",
    textbookId: "6",
    index: 1,
    title: "Continents and Oceans",
    titleAr: "القارات والمحيطات",
  },
  {
    id: "22",
    textbookId: "6",
    index: 2,
    title: "Climate and Weather",
    titleAr: "المناخ والطقس",
  },
  {
    id: "23",
    textbookId: "6",
    index: 3,
    title: "Natural Resources",
    titleAr: "الموارد الطبيعية",
    videoUrl: "/placeholder-video.mp4",
    videoTitle: "Natural Resources Conservation",
    videoTitleAr: "حماية الموارد الطبيعية",
  },
  {
    id: "24",
    textbookId: "8",
    index: 3,
    title: "Modern Literature: Narrative Techniques",
    titleAr: "الأدب الحديث: تقنيات السرد",
    videoUrl: "/placeholder-video.mp4",
    videoTitle: "Narrative Techniques in Modern Arabic Literature",
    videoTitleAr: "تقنيات السرد في الأدب العربي الحديث",
  },
  {
    id: "25",
    textbookId: "8",
    index: 5,
    title: "Modern Literature: Free Verse Poetry",
    titleAr: "الأدب الحديث: الشعر الحر",
    videoUrl: "/placeholder-video.mp4",
    videoTitle: "Understanding Free Verse Poetry",
    videoTitleAr: "فهم الشعر الحر",
  },
  {
    id: "26",
    textbookId: "8",
    index: 6,
    title: "Modern Literature: Contemporary Novel",
    titleAr: "الأدب الحديث: الرواية المعاصرة",
    videoUrl: "/placeholder-video.mp4",
    videoTitle: "Themes in the Contemporary Arabic Novel",
    videoTitleAr: "ثيمات في الرواية العربية المعاصرة",
  },
  {
    id: "27",
    textbookId: "8",
    index: 7,
    title: "Modern Literature: Short Story Forms",
    titleAr: "الأدب الحديث: أشكال القصة القصيرة",
    videoUrl: "/placeholder-video.mp4",
    videoTitle: "Short Story Forms and Structures",
    videoTitleAr: "أشكال وبُنى القصة القصيرة",
  },
]

export const mockCitations: Citation[] = [
  {
    id: "1",
    chapterId: "1",
    pageStart: 15,
    pageEnd: 17,
    snippet: "Algebra is a branch of mathematics dealing with symbols and the rules for manipulating those symbols.",
    snippetAr: "الجبر هو فرع من الرياضيات يتعامل مع الرموز وقواعد التعامل مع هذه الرموز.",
  },
  {
    id: "2",
    chapterId: "2",
    pageStart: 22,
    pageEnd: 24,
    snippet:
      "Linear equations are algebraic equations in which each term is either a constant or the product of a constant and a single variable.",
    snippetAr: "المعادلات الخطية هي معادلات جبرية حيث كل حد إما ثابت أو حاصل ضرب ثابت في متغير واحد.",
  },
  {
    id: "3",
    chapterId: "3",
    pageStart: 8,
    pageEnd: 10,
    snippet:
      "Plants have specialized structures including roots, stems, and leaves that help them survive and reproduce.",
    snippetAr: "النباتات لها تراكيب متخصصة تشمل الجذور والسيقان والأوراق التي تساعدها على البقاء والتكاثر.",
  },
  {
    id: "4",
    chapterId: "8",
    pageStart: 45,
    pageEnd: 47,
    snippet: "The animal kingdom is divided into vertebrates and invertebrates based on the presence of a backbone.",
    snippetAr: "تنقسم المملكة الحيوانية إلى فقاريات ولافقاريات بناءً على وجود العمود الفقري.",
  },
  {
    id: "5",
    chapterId: "11",
    pageStart: 12,
    pageEnd: 14,
    snippet:
      "Classical Arabic poetry follows specific meters and rhyme schemes that have been preserved for centuries.",
    snippetAr: "يتبع الشعر العربي الكلاسيكي بحوراً وقوافي محددة تم الحفاظ عليها لقرون.",
  },
  {
    id: "6",
    chapterId: "24",
    pageStart: 30,
    pageEnd: 33,
    snippet:
      "Modern narrative in Arabic literature often employs stream of consciousness and fragmented timelines.",
    snippetAr: "يوظف السرد الحديث في الأدب العربي كثيراً تيار الوعي والجداول الزمنية المجزأة.",
  },
  {
    id: "7",
    chapterId: "25",
    pageStart: 10,
    pageEnd: 12,
    snippet:
      "Free verse broke away from strict meters, prioritizing imagery, rhythm, and semantic resonance.",
    snippetAr: "تحرر الشعر الحر من البحور الصارمة، وقدم الصورة والإيقاع والحمولة الدلالية.",
  },
  {
    id: "8",
    chapterId: "26",
    pageStart: 45,
    pageEnd: 48,
    snippet:
      "Contemporary Arabic novels frequently explore identity, displacement, and societal transformation.",
    snippetAr: "تستكشف الروايات العربية المعاصرة الهوية والاقتلاع والتحولات الاجتماعية.",
  },
  {
    id: "9",
    chapterId: "27",
    pageStart: 20,
    pageEnd: 22,
    snippet:
      "Short stories rely on concentrated narratives, symbolic density, and decisive endings.",
    snippetAr: "تعتمد القصة القصيرة على سرد مكثف وكثافة رمزية ونهايات حاسمة.",
  },
]

export const mockPracticeItems: PracticeItem[] = [
  {
    id: "1",
    chapterId: "1",
    type: "mcq",
    prompt: "Introduction to Algebra",
    promptAr: "مقدمة في الجبر",
    options: ["x = 1", "x = 2", "x = 3", "x = 4"],
    optionsAr: ["س = 1", "س = 2", "س = 3", "س = 4"],
    answer: "x = 2",
    answerAr: "س = 2",
    explanation: "Subtract 3 from both sides: 2x = 4, then divide by 2: x = 2",
    explanationAr: "اطرح 3 من الطرفين: 2س = 4، ثم اقسم على 2: س = 2",
    citationId: "1",
    videoUrl: "/placeholder-video.mp4",
    videoTitle: "Algebra Problem Solving Techniques",
    videoTitleAr: "تقنيات حل مسائل الجبر",
  },
  {
    id: "2",
    chapterId: "2",
    type: "mcq",
    prompt: "What is the slope of the line y = 3x + 2?",
    promptAr: "ما هو ميل الخط المستقيم ص = 3س + 2؟",
    options: ["2", "3", "5", "1"],
    optionsAr: ["2", "3", "5", "1"],
    answer: "3",
    answerAr: "3",
    explanation: "In the equation y = mx + b, m represents the slope. Here m = 3.",
    explanationAr: "في المعادلة ص = م س + ب، م يمثل الميل. هنا م = 3.",
    citationId: "2",
  },
  {
    id: "3",
    chapterId: "3",
    type: "short",
    prompt: "Name three main parts of a plant.",
    promptAr: "اذكر ثلاثة أجزاء رئيسية من النبات.",
    answer: "Roots, stem, and leaves",
    answerAr: "الجذور والساق والأوراق",
    explanation: "These are the basic structures that all plants have for survival.",
    explanationAr: "هذه هي التراكيب الأساسية التي تملكها جميع النباتات للبقاء.",
    citationId: "3",
    videoUrl: "/placeholder-video.mp4",
    videoTitle: "Plant Parts Identification",
    videoTitleAr: "تحديد أجزاء النبات",
  },
  {
    id: "4",
    chapterId: "4",
    type: "mcq",
    prompt: "What is the solution to x² - 4 = 0?",
    promptAr: "ما هو حل المعادلة س² - 4 = 0؟",
    options: ["x = 2", "x = ±2", "x = 4", "x = ±4"],
    optionsAr: ["س = 2", "س = ±2", "س = 4", "س = ±4"],
    answer: "x = ±2",
    answerAr: "س = ±2",
    explanation: "x² = 4, so x = ±√4 = ±2",
    explanationAr: "س² = 4، إذن س = ±√4 = ±2",
    citationId: "4",
  },
  {
    id: "5",
    chapterId: "8",
    type: "mcq",
    prompt: "Which of these is a vertebrate?",
    promptAr: "أي من هذه الحيوانات فقاري؟",
    options: ["Jellyfish", "Spider", "Fish", "Worm"],
    optionsAr: ["قنديل البحر", "العنكبوت", "السمك", "الدودة"],
    answer: "Fish",
    answerAr: "السمك",
    explanation: "Fish have a backbone, making them vertebrates.",
    explanationAr: "الأسماك لها عمود فقري، مما يجعلها من الفقاريات.",
    citationId: "5",
  },
  {
    id: "6",
    chapterId: "11",
    type: "short",
    prompt: "What is the main characteristic of classical Arabic poetry?",
    promptAr: "ما هي الخاصية الرئيسية للشعر العربي الكلاسيكي؟",
    answer: "Specific meters and rhyme schemes",
    answerAr: "بحور وقوافي محددة",
    explanation: "Classical Arabic poetry follows traditional patterns of rhythm and rhyme.",
    explanationAr: "يتبع الشعر العربي الكلاسيكي أنماطاً تقليدية من الإيقاع والقافية.",
    citationId: "5",
  },
  {
    id: "7",
    chapterId: "14",
    type: "mcq",
    prompt: "Which sentence uses present tense correctly?",
    promptAr: "أي جملة تستخدم زمن المضارع بشكل صحيح؟",
    options: ["I go to school", "I went to school", "I will go to school", "I have gone to school"],
    optionsAr: ["أذهب إلى المدرسة", "ذهبت إلى المدرسة", "سأذهب إلى المدرسة", "لقد ذهبت إلى المدرسة"],
    answer: "I go to school",
    answerAr: "أذهب إلى المدرسة",
    explanation: "Present tense describes actions happening now or regularly.",
    explanationAr: "زمن المضارع يصف الأفعال التي تحدث الآن أو بانتظام.",
  },
  {
    id: "8",
    chapterId: "18",
    type: "mcq",
    prompt: "Which civilization built the pyramids?",
    promptAr: "أي حضارة بنت الأهرامات؟",
    options: ["Greek", "Roman", "Egyptian", "Mesopotamian"],
    optionsAr: ["اليونانية", "الرومانية", "المصرية", "بلاد الرافدين"],
    answer: "Egyptian",
    answerAr: "المصرية",
    explanation: "The ancient Egyptians built the famous pyramids as tombs for their pharaohs.",
    explanationAr: "بنى المصريون القدماء الأهرامات الشهيرة كمقابر لفراعنتهم.",
    videoUrl: "/placeholder-video.mp4",
    videoTitle: "Pyramids and Ancient Egypt",
    videoTitleAr: "الأهرامات والحضارة المصرية القديمة",
  },
  {
    id: "9",
    chapterId: "21",
    type: "short",
    prompt: "How many continents are there?",
    promptAr: "كم عدد القارات؟",
    answer: "Seven",
    answerAr: "سبع",
    explanation:
      "There are seven continents: Asia, Africa, North America, South America, Antarctica, Europe, and Australia.",
    explanationAr:
      "هناك سبع قارات: آسيا وأفريقيا وأمريكا الشمالية وأمريكا الجنوبية والقارة القطبية الجنوبية وأوروبا وأستراليا.",
  },
  {
    id: "10",
    chapterId: "9",
    type: "mcq",
    prompt: "What are the three states of matter?",
    promptAr: "ما هي حالات المادة الثلاث؟",
    options: ["Solid, Liquid, Gas", "Hot, Cold, Warm", "Big, Medium, Small", "Fast, Slow, Still"],
    optionsAr: ["صلب، سائل، غاز", "ساخن، بارد، دافئ", "كبير، متوسط، صغير", "سريع، بطيء، ثابت"],
    answer: "Solid, Liquid, Gas",
    answerAr: "صلب، سائل، غاز",
    explanation: "Matter exists in three main states: solid (ice), liquid (water), and gas (steam).",
    explanationAr: "توجد المادة في ثلاث حالات رئيسية: صلبة (جليد)، سائلة (ماء)، وغازية (بخار).",
  },
  {
    id: "11",
    chapterId: "24",
    type: "mcq",
    prompt: "Which device is typical of modern narrative?",
    promptAr: "أي تقنية تُعد شائعة في السرد الحديث؟",
    options: ["Strict rhyme scheme", "Stream of consciousness", "Classical meter", "Heroic couplet"],
    optionsAr: ["قافية صارمة", "تيار الوعي", "بحر كلاسيكي", "البيتان المتقفيان"],
    answer: "Stream of consciousness",
    answerAr: "تيار الوعي",
    explanation: "Modern narratives often use inner monologue and non-linear time.",
    explanationAr: "تستخدم السرديات الحديثة الحوار الداخلي والزمن غير الخطي.",
    citationId: "6",
    videoUrl: "/placeholder-video.mp4",
    videoTitle: "Stream of Consciousness Overview",
    videoTitleAr: "نظرة عامة على تيار الوعي",
  },
  {
    id: "12",
    chapterId: "25",
    type: "short",
    prompt: "Define free verse in one sentence.",
    promptAr: "عرّف الشعر الحر في جملة واحدة.",
    answer: "Poetry that forgoes strict meters while preserving rhythm and imagery.",
    answerAr: "شعر يتخلى عن البحور الصارمة مع الحفاظ على الإيقاع والصورة.",
    explanation: "Free verse focuses on cadence and semantic weight over fixed patterns.",
    explanationAr: "يركز الشعر الحر على الإيقاع والحمولة الدلالية بدلاً من الأوزان الثابتة.",
    citationId: "7",
  },
  {
    id: "13",
    chapterId: "26",
    type: "mcq",
    prompt: "A recurring theme in contemporary Arabic novels is:",
    promptAr: "ثيمة متكررة في الرواية العربية المعاصرة هي:",
    options: ["Courtly love", "Displacement and identity", "Chivalric codes", "Pastoral idyll"],
    optionsAr: ["الحب العذري", "الاقتلاع والهوية", "أكواد الفروسية", "الريف الهادئ"],
    answer: "Displacement and identity",
    answerAr: "الاقتلاع والهوية",
    explanation: "Many works grapple with migration and identity formation.",
    explanationAr: "تكافح أعمال عديدة مع قضايا الهجرة وتشكّل الهوية.",
    citationId: "8",
  },
  {
    id: "14",
    chapterId: "27",
    type: "short",
    prompt: "Name two features of short stories.",
    promptAr: "اذكر ميزتين من ميزات القصة القصيرة.",
    answer: "Concentrated narrative; decisive ending.",
    answerAr: "سرد مكثف؛ نهاية حاسمة.",
    explanation: "Short stories emphasize tight structure and symbolic density.",
    explanationAr: "تؤكد القصة القصيرة على البنية المحكمة والكثافة الرمزية.",
    citationId: "9",
  },
]
