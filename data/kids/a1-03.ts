import type { KidsChapter } from "../../lib/types";

export const kidsChapter: KidsChapter = {
  chapterId: "a1-03",
  titleKid: "Angka, Hari, dan Jam Seru",
  intro:
    "Halo, penjelajah angka! Di bab ini kamu belajar menghitung, menyebut nama hari, dan membaca jam dalam Bahasa Inggris. Ayo hitung bersama, satu, dua, tiga!",
  objectives: [
    "Menyebutkan angka 1 sampai 100 dalam Bahasa Inggris.",
    "Menyebutkan tujuh hari dalam seminggu.",
    "Menanyakan dan menyebutkan jam, misalnya jam tujuh tepat.",
  ],
  theory: [
    {
      heading: "Angka 1 sampai 100",
      content:
        "Angka 1 sampai 10: one, two, three, four, five, six, seven, eight, nine, ten. Angka 11 sampai 19 berakhiran -teen, misalnya thirteen (13) dan fifteen (15). Angka puluhan berakhiran -ty, misalnya twenty (20) dan thirty (30). Angka 21 adalah twenty-one, dan 100 adalah one hundred.",
      formula: "1–10: one … ten · 13: thirteen · 20: twenty · 21: twenty-one · 100: one hundred",
      bullets: [
        "11 = eleven, 12 = twelve (ingat dua kata khusus ini).",
        "15 = fifteen, 50 = fifty. Bunyinya mirip, hati-hati ya!",
        "Kamu bisa menghitung pensil, kelereng, atau teman di kelas.",
      ],
    },
    {
      heading: "Hari dan Bulan",
      content:
        "Ada tujuh hari: Monday (Senin), Tuesday (Selasa), Wednesday (Rabu), Thursday (Kamis), Friday (Jumat), Saturday (Sabtu), dan Sunday (Minggu). Nama hari selalu diawali huruf besar. Bulan juga begitu, misalnya January, February, dan December.",
      formula: "Monday – Tuesday – Wednesday – Thursday – Friday – Saturday – Sunday",
      bullets: [
        "Today is Monday. = Hari ini hari Senin.",
        "Tomorrow is Tuesday. = Besok hari Selasa.",
        "Sunday is a holiday. = Hari Minggu adalah hari libur.",
      ],
    },
    {
      heading: "Membaca Jam",
      content:
        "Untuk bertanya jam, bilang 'What time is it?'. Jawabnya 'It is seven o'clock' untuk jam tujuh tepat. Jam tujuh tiga puluh bisa dibilang 'It is seven thirty' atau 'It is half past seven'.",
      formula: "What time is it? → It is + jam + o'clock / It is seven thirty.",
      bullets: [
        "I go to school at seven o'clock. (Aku pergi ke sekolah jam tujuh.)",
        "We play football at four thirty. (Kami bermain bola jam empat tiga puluh.)",
        "It is time for lunch! (Waktunya makan siang!)",
      ],
    },
  ],
  commonMistakes: [
    {
      wrong: "Today is monday.",
      correct: "Today is Monday.",
      note: "Nama hari selalu diawali huruf besar: Monday, Tuesday, Sunday.",
    },
    {
      wrong: "It is seven clock.",
      correct: "It is seven o'clock.",
      note: "Untuk jam tepat, pakai o'clock. Jangan lupa huruf o dan tanda petiknya.",
    },
  ],
  vocabulary: [
    { word: "one", translation: "satu", emoji: "1️⃣", example: "I have one pencil.", exampleTranslation: "Aku punya satu pensil." },
    { word: "ten", translation: "sepuluh", emoji: "🔟", example: "Ten children play in the park.", exampleTranslation: "Sepuluh anak bermain di taman." },
    { word: "twenty", translation: "dua puluh", emoji: "✌️", example: "There are twenty books on the shelf.", exampleTranslation: "Ada dua puluh buku di rak." },
    { word: "hundred", translation: "seratus", emoji: "💯", example: "One hundred students are at my school.", exampleTranslation: "Seratus murid ada di sekolahku." },
    { word: "Monday", translation: "Senin", emoji: "📅", example: "Today is Monday.", exampleTranslation: "Hari ini hari Senin." },
    { word: "Friday", translation: "Jumat", emoji: "🕌", example: "We have English class on Friday.", exampleTranslation: "Kami ada pelajaran Bahasa Inggris hari Jumat." },
    { word: "Sunday", translation: "Minggu", emoji: "🌞", example: "Sunday is a holiday.", exampleTranslation: "Hari Minggu adalah hari libur." },
    { word: "today", translation: "hari ini", emoji: "📌", example: "What day is it today?", exampleTranslation: "Hari apa hari ini?" },
    { word: "tomorrow", translation: "besok", emoji: "➡️", example: "See you tomorrow, Bima!", exampleTranslation: "Sampai jumpa besok, Bima!" },
    { word: "morning", translation: "pagi", emoji: "🌅", example: "I go to school in the morning.", exampleTranslation: "Aku pergi ke sekolah di pagi hari." },
    { word: "afternoon", translation: "siang / sore", emoji: "☀️", example: "We play football in the afternoon.", exampleTranslation: "Kami bermain bola di sore hari." },
    { word: "o'clock", translation: "tepat (jam)", emoji: "🕖", example: "It is seven o'clock.", exampleTranslation: "Sekarang jam tujuh tepat." },
  ],
  examples: [
    { en: "I have three pencils.", id: "Aku punya tiga pensil." },
    { en: "Sinta is eleven years old.", id: "Sinta berumur sebelas tahun." },
    { en: "Today is Wednesday.", id: "Hari ini hari Rabu." },
    { en: "Tomorrow is Thursday.", id: "Besok hari Kamis." },
    { en: "What time is it?", id: "Jam berapa sekarang?" },
    { en: "It is seven o'clock.", id: "Sekarang jam tujuh tepat." },
    { en: "School starts at seven thirty.", id: "Sekolah mulai jam tujuh tiga puluh." },
    { en: "We play in the park on Sunday.", id: "Kami bermain di taman pada hari Minggu." },
  ],
  dialogueTitle: "Jam Berapa Sekarang?",
  dialogue: [
    { speaker: "Dika", text: "Good morning, Putri! What day is it today?", translation: "Selamat pagi, Putri! Hari apa hari ini?" },
    { speaker: "Putri", text: "Today is Monday. We have English class today.", translation: "Hari ini hari Senin. Kita ada pelajaran Bahasa Inggris hari ini." },
    { speaker: "Dika", text: "What time is it now?", translation: "Jam berapa sekarang?" },
    { speaker: "Putri", text: "It is seven o'clock. School starts at seven thirty.", translation: "Sekarang jam tujuh tepat. Sekolah mulai jam tujuh tiga puluh." },
    { speaker: "Dika", text: "Great, we are not late. How many pencils do you have?", translation: "Bagus, kita tidak terlambat. Berapa pensil yang kamu punya?" },
    { speaker: "Putri", text: "I have five pencils. One is for you!", translation: "Aku punya lima pensil. Satu untukmu!" },
    { speaker: "Dika", text: "Thank you, Putri!", translation: "Terima kasih, Putri!" },
  ],
  practice: [
    {
      type: "mcq",
      instruction: "Pilih angka yang benar.",
      question: "Which number is fifteen?",
      options: ["5", "15", "50", "55"],
      answer: "15",
      explanation: "Fifteen adalah 15. Fifty adalah 50.",
    },
    {
      type: "fill",
      instruction: "Isi hari yang hilang.",
      question: "Monday, Tuesday, ___, Thursday.",
      answer: "Wednesday",
      explanation: "Urutan hari: Monday, Tuesday, Wednesday, Thursday.",
    },
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "What time is it? (Jam tujuh tepat)",
      options: ["It is seven o'clock.", "It is seven clock.", "It is Monday seven."],
      answer: "It is seven o'clock.",
      explanation: "Jam tepat memakai o'clock: It is seven o'clock.",
    },
    {
      type: "arrange",
      instruction: "Susun kata menjadi kalimat yang benar.",
      question: "is / Today / Friday",
      answer: "Today is Friday",
      explanation: "Urutan yang benar: Today is Friday (hari ini hari Jumat).",
    },
    {
      type: "fill",
      instruction: "Isi angka dalam Bahasa Inggris.",
      question: "I have ___ fingers on two hands. (10)",
      answer: "ten",
      explanation: "Angka 10 dalam Bahasa Inggris adalah ten.",
    },
  ],
  summary: [
    "Angka belasan berakhiran -teen, angka puluhan berakhiran -ty.",
    "Tujuh hari: Monday sampai Sunday, selalu diawali huruf besar.",
    "Bertanya jam: What time is it? Menjawab: It is seven o'clock.",
    "Today = hari ini, tomorrow = besok.",
  ],
  writingTask:
    "Tulis jadwal harimu dalam Bahasa Inggris. Contoh: I wake up at six o'clock. I go to school at seven o'clock. Today is Monday. Tulis 3 kalimat saja, kamu bisa!",
  readingPassage:
    "Bima wakes up at six o'clock in the morning. Today is Saturday, so there is no school. At nine o'clock, Bima plays football with Raka and Dika. They count the goals together: one, two, three! In the afternoon, Bima reads a story book at home. Saturday is Bima's favourite day.",
  readingQuestions: [
    {
      type: "mcq",
      question: "What time does Bima wake up?",
      options: ["At six o'clock", "At seven o'clock", "At nine o'clock"],
      answer: "At six o'clock",
      explanation: "Bima bangun jam enam tepat di pagi hari.",
    },
    {
      type: "mcq",
      question: "What day is it in the story?",
      options: ["Monday", "Friday", "Saturday"],
      answer: "Saturday",
      explanation: "Di cerita, hari ini hari Sabtu (Saturday).",
    },
    {
      type: "truefalse",
      question: "Bima goes to school on Saturday.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Salah. Hari Sabtu tidak ada sekolah, Bima bermain bola.",
    },
  ],
  listeningText:
    "Hello! I am Sinta. I am eleven years old. Today is Friday. My English class starts at eight o'clock. I love numbers!",
  listeningQuestions: [
    {
      type: "mcq",
      question: "How old is Sinta?",
      options: ["Ten", "Eleven", "Twelve"],
      answer: "Eleven",
      explanation: "Sinta berumur sebelas tahun (eleven).",
    },
    {
      type: "mcq",
      question: "What day is it?",
      options: ["Thursday", "Friday", "Sunday"],
      answer: "Friday",
      explanation: "Hari ini hari Jumat (Friday).",
    },
    {
      type: "truefalse",
      question: "Sinta's English class starts at eight o'clock.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Benar. Kelas Bahasa Inggris Sinta mulai jam delapan tepat.",
    },
  ],
  quiz: [
    {
      type: "mcq",
      question: "Which number is twenty-one?",
      options: ["12", "20", "21", "31"],
      answer: "21",
      explanation: "Twenty-one adalah 21.",
    },
    {
      type: "fill",
      question: "Saturday, ___, Monday.",
      answer: "Sunday",
      explanation: "Setelah Saturday adalah Sunday, lalu Monday.",
    },
    {
      type: "truefalse",
      question: "One hundred is 100.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Benar. One hundred adalah 100.",
    },
    {
      type: "arrange",
      question: "Arrange the words: seven / It / o'clock / is",
      answer: "It is seven o'clock",
      explanation: "Urutan yang benar: It is seven o'clock.",
    },
    {
      type: "mcq",
      question: "How do you ask the time?",
      options: ["What day is it?", "What time is it?", "How old are you?"],
      answer: "What time is it?",
      explanation: "Untuk bertanya jam: What time is it?",
    },
    {
      type: "fill",
      question: "Today is Tuesday. Tomorrow is ___.",
      answer: "Wednesday",
      explanation: "Setelah Tuesday adalah Wednesday.",
    },
    {
      type: "truefalse",
      question: "Fifty is 15.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Salah. Fifty adalah 50. Fifteen adalah 15.",
    },
    {
      type: "mcq",
      question: "Which word means 'besok'?",
      options: ["Today", "Yesterday", "Tomorrow"],
      answer: "Tomorrow",
      explanation: "Tomorrow artinya besok.",
    },
  ],
};
