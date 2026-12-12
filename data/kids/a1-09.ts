import type { KidsChapter } from "../../lib/types";

/** A1-09 versi anak · Ayo Bertanya! */
export const kidsChapter: KidsChapter = {
  chapterId: "a1-09",
  titleKid: "Ayo Bertanya!",
  intro:
    "Halo, penjelajah hebat! Anak pintar suka bertanya. Di bab ini kamu belajar bertanya dalam Bahasa Inggris: siapa namamu, di mana rumahmu, dan apa makanan kesukaanmu. Ayo bertanya dengan berani!",
  objectives: [
    "Bertanya dan menjawab pertanyaan ya atau tidak.",
    "Memakai kata tanya what, where, when, who, why, dan how.",
    "Bertanya tentang teman, keluarga, dan sekolah.",
  ],
  theory: [
    {
      heading: "Pertanyaan Ya atau Tidak",
      content:
        "Ada pertanyaan yang dijawab yes atau no. Jika kalimatnya memakai am, is, atau are, pindahkan kata itu ke depan. Jika memakai kata kerja biasa, pakai Do atau Does di depan.",
      formula: "Is / Are + subjek + ...? · Do / Does + subjek + kata kerja ...?",
      bullets: [
        "Are you ready? — Yes, I am. (Apakah kamu siap? Ya.)",
        "Is she your sister? — No, she isn't.",
        "Do you like cats? — Yes, I do.",
        "Does Raka play chess? — No, he doesn't.",
      ],
    },
    {
      heading: "Kata Tanya: What, Where, When, Who",
      content:
        "Kata tanya diletakkan di depan kalimat. What menanyakan apa, where menanyakan di mana, when menanyakan kapan, dan who menanyakan siapa.",
      formula: "What / Where / When / Who + do/does/is/are + subjek ...?",
      bullets: [
        "What is your name? — My name is Sinta.",
        "Where do you live? — I live near my school.",
        "When do you go to school? — At seven o'clock.",
        "Who is your best friend? — Nadia is my best friend.",
      ],
    },
    {
      heading: "Kata Tanya: Why, How, How Many",
      content:
        "Why menanyakan mengapa, jawabannya memakai because (karena). How menanyakan bagaimana. How many menanyakan berapa banyak benda yang bisa dihitung, misalnya buku atau pensil.",
      formula: "Why ...? — Because ... · How many + benda + do you have?",
      bullets: [
        "Why do you like English? — Because it is fun!",
        "How are you today? — I am fine, thank you.",
        "How many books do you have? — I have five books.",
        "How much is this pencil? — It is two thousand rupiah.",
      ],
    },
  ],
  commonMistakes: [
    {
      wrong: "Do you are happy?",
      correct: "Are you happy?",
      note: "Kalimat dengan am/is/are tidak memakai Do. Pindahkan are ke depan.",
    },
    {
      wrong: "Where you live?",
      correct: "Where do you live?",
      note: "Pertanyaan dengan kata kerja biasa perlu do atau does.",
    },
  ],
  vocabulary: [
    { word: "what", translation: "apa", emoji: "❓", example: "What is your favourite food?", exampleTranslation: "Apa makanan kesukaanmu?" },
    { word: "where", translation: "di mana", emoji: "📍", example: "Where is my school bag?", exampleTranslation: "Di mana tas sekolahku?" },
    { word: "when", translation: "kapan", emoji: "🕐", example: "When do you play football?", exampleTranslation: "Kapan kamu bermain sepak bola?" },
    { word: "who", translation: "siapa", emoji: "🧑", example: "Who is your best friend?", exampleTranslation: "Siapa sahabatmu?" },
    { word: "why", translation: "mengapa", emoji: "🤔", example: "Why do you like cats?", exampleTranslation: "Mengapa kamu suka kucing?" },
    { word: "how", translation: "bagaimana", emoji: "😊", example: "How are you today?", exampleTranslation: "Bagaimana kabarmu hari ini?" },
    { word: "how many", translation: "berapa banyak", emoji: "🔢", example: "How many pencils do you have?", exampleTranslation: "Berapa banyak pensil yang kamu punya?" },
    { word: "how much", translation: "berapa harga", emoji: "🏷️", example: "How much is this sticker?", exampleTranslation: "Berapa harga stiker ini?" },
    { word: "because", translation: "karena", emoji: "💡", example: "I like English because it is fun.", exampleTranslation: "Aku suka Bahasa Inggris karena menyenangkan." },
    { word: "question", translation: "pertanyaan", emoji: "🙋", example: "I have a question, Miss.", exampleTranslation: "Aku punya pertanyaan, Bu Guru." },
    { word: "answer", translation: "jawaban; menjawab", emoji: "✅", example: "Please answer my question.", exampleTranslation: "Tolong jawab pertanyaanku." },
    { word: "today", translation: "hari ini", emoji: "🌞", example: "How is the weather today?", exampleTranslation: "Bagaimana cuaca hari ini?" },
  ],
  examples: [
    { en: "What is your name?", id: "Siapa namamu?" },
    { en: "Where do you live?", id: "Di mana kamu tinggal?" },
    { en: "When is your birthday?", id: "Kapan ulang tahunmu?" },
    { en: "Who is your teacher?", id: "Siapa gurumu?" },
    { en: "Why do you like drawing?", id: "Mengapa kamu suka menggambar?" },
    { en: "How many brothers do you have?", id: "Berapa banyak saudara laki-laki yang kamu punya?" },
    { en: "Are you ready for the game?", id: "Apakah kamu siap untuk permainannya?" },
    { en: "Do you like fried rice?", id: "Apakah kamu suka nasi goreng?" },
  ],
  dialogueTitle: "Teman Baru di Kelas",
  dialogue: [
    { speaker: "Sinta", text: "Hi! What is your name?", translation: "Hai! Siapa namamu?" },
    { speaker: "Bima", text: "My name is Bima. I am new here.", translation: "Namaku Bima. Aku baru di sini." },
    { speaker: "Sinta", text: "Where do you live, Bima?", translation: "Di mana kamu tinggal, Bima?" },
    { speaker: "Bima", text: "I live near the school.", translation: "Aku tinggal dekat sekolah." },
    { speaker: "Sinta", text: "Do you like football?", translation: "Apakah kamu suka sepak bola?" },
    { speaker: "Bima", text: "Yes, I do! I play every Sunday.", translation: "Ya! Aku bermain setiap hari Minggu." },
    { speaker: "Sinta", text: "Great! Who is your favourite player?", translation: "Hebat! Siapa pemain kesukaanmu?" },
    { speaker: "Bima", text: "My older brother. He teaches me to play.", translation: "Kakakku. Dia mengajariku bermain." },
  ],
  practice: [
    {
      type: "mcq",
      instruction: "Pilih kata tanya yang benar.",
      question: "____ do you live? — I live near my school.",
      options: ["What", "Where", "When"],
      answer: "Where",
      explanation: "Menanyakan tempat memakai where (di mana).",
    },
    {
      type: "fill",
      instruction: "Isi titik-titik dengan Do atau Does.",
      question: "____ she like cats?",
      answer: "Does",
      explanation: "Subjek she memakai Does.",
    },
    {
      type: "arrange",
      instruction: "Susun kata-kata ini menjadi pertanyaan yang benar.",
      question: "is / What / name / your",
      answer: "What is your name",
      explanation: "Urutan yang benar: What is your name?",
    },
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "Are you ready? — ____",
      options: ["Yes, I do.", "Yes, I am.", "Yes, I does."],
      answer: "Yes, I am.",
      explanation: "Pertanyaan dengan are dijawab dengan am: Yes, I am.",
    },
    {
      type: "fill",
      instruction: "Isi titik-titik dengan kata tanya yang tepat.",
      question: "____ many books do you have?",
      answer: "How",
      explanation: "Berapa banyak buku adalah How many books.",
    },
  ],
  summary: [
    "Pertanyaan ya/tidak memakai Is/Are atau Do/Does di depan.",
    "What = apa, where = di mana, when = kapan, who = siapa.",
    "Why = mengapa, jawabannya memakai because (karena).",
    "How many menanyakan berapa banyak benda yang bisa dihitung.",
  ],
  writingTask:
    "Tulis 4 pertanyaan untuk teman barumu. Contoh: What is your name? Where do you live? Do you like cats? How many sisters do you have?",
  readingPassage:
    "Today a new student named Putri comes to Nadia's class. Nadia asks many questions. Where do you live? Do you like drawing? How many brothers do you have? Putri smiles and answers happily: she lives near the park and she loves drawing animals. Now Nadia and Putri are good friends.",
  readingQuestions: [
    {
      type: "mcq",
      question: "Who is the new student?",
      options: ["Nadia", "Putri", "Sinta"],
      answer: "Putri",
      explanation: "Teks berkata: Her name is Putri.",
    },
    {
      type: "truefalse",
      question: "Putri lives near the park.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Teks berkata: She lives near the park.",
    },
    {
      type: "mcq",
      question: "What does Putri love?",
      options: ["Drawing animals", "Playing football", "Watching TV"],
      answer: "Drawing animals",
      explanation: "Teks berkata: she loves drawing animals.",
    },
  ],
  listeningText:
    "Hello, I am Raka. Today I ask my friend Dika some questions. What is your favourite food? He likes fried chicken. When do you play badminton? He plays on Saturday. Why do you like badminton? Because it is fun and healthy. Dika is a happy boy!",
  listeningQuestions: [
    {
      type: "mcq",
      question: "What is Dika's favourite food?",
      options: ["Fried rice", "Fried chicken", "Noodles"],
      answer: "Fried chicken",
      explanation: "Audio berkata: He likes fried chicken.",
    },
    {
      type: "truefalse",
      question: "Dika plays badminton on Sunday.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Dika bermain badminton hari Sabtu: He plays on Saturday.",
    },
    {
      type: "mcq",
      question: "Why does Dika like badminton?",
      options: ["Because it is easy", "Because it is fun and healthy", "Because it is new"],
      answer: "Because it is fun and healthy",
      explanation: "Audio berkata: Because it is fun and healthy.",
    },
  ],
  quiz: [
    {
      type: "mcq",
      question: "____ is your best friend? — Sinta is my best friend.",
      options: ["Who", "Where", "When"],
      answer: "Who",
      explanation: "Menanyakan orang memakai who (siapa).",
    },
    {
      type: "truefalse",
      question: "'Do you are a student?' is correct.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Yang benar: Are you a student? Kalimat dengan are tidak memakai Do.",
    },
    {
      type: "fill",
      question: "____ do you go to school? — At seven o'clock.",
      answer: "When",
      explanation: "Menanyakan waktu memakai when (kapan).",
    },
    {
      type: "arrange",
      question: "Arrange the words: live / Where / you / do",
      answer: "Where do you live",
      explanation: "Urutan yang benar: Where do you live?",
    },
    {
      type: "mcq",
      question: "Why do you like English? — ____ it is fun.",
      options: ["Because", "What", "How"],
      answer: "Because",
      explanation: "Jawaban why memakai because (karena).",
    },
    {
      type: "fill",
      question: "____ you like milk? — Yes, I do.",
      answer: "Do",
      explanation: "Subjek you memakai Do.",
    },
    {
      type: "truefalse",
      question: "'How many' asks about a number of things.",
      options: ["True", "False"],
      answer: "True",
      explanation: "How many menanyakan berapa banyak benda.",
    },
    {
      type: "arrange",
      question: "Arrange the words: many / How / pencils / have / you / do",
      answer: "How many pencils do you have",
      explanation: "Urutan yang benar: How many pencils do you have?",
    },
  ],
};
