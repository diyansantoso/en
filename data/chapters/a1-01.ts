import type { Chapter } from "../../lib/types";

/** A1-01 · Alphabet and Pronunciation — bab contoh (pola struktur A–H). */
export const chapter: Chapter = {
  id: "a1-01",
  level: "A1",
  number: 1,
  title: "Alphabet and Pronunciation",
  titleId: "Alfabet dan Pelafalan",
  objectives: [
    "Mengenali dan melafalkan ke-26 huruf alfabet Bahasa Inggris dengan benar.",
    "Mengeja nama dan kata sederhana dengan lantang.",
    "Membedakan huruf vokal dan konsonan.",
    "Mengucapkan bunyi-bunyi dasar seperti /θ/, /ʃ/, dan /tʃ/.",
  ],
  competencies: [
    "Mampu mengeja kata dalam Bahasa Inggris.",
    "Mampu membaca kata-kata sederhana dengan pelafalan yang jelas.",
    "Mampu mengucapkan alfabet dengan lancar dari A sampai Z.",
  ],
  estimatedMinutes: 30,
  introductionId:
    "Setiap bahasa dimulai dari huruf. Dalam bab ini kamu akan belajar 26 huruf alfabet Bahasa Inggris, cara mengucapkannya, dan bunyi-bunyi yang tidak ada dalam Bahasa Indonesia. Pelafalan yang benar sejak awal akan membuat orang lain mudah memahami kamu — dan membuat kamu lebih percaya diri berbicara.",
  introductionEn:
    "Every language starts with letters. In this lesson, you will learn the 26 letters of the English alphabet, how to pronounce them, and some sounds that do not exist in Indonesian. Correct pronunciation from the start will help other people understand you — and help you feel more confident when you speak.",
  whenToUse:
    "Kamu memakai alfabet setiap hari: saat mengeja nama di telepon, menulis alamat email, membaca rambu, atau mempelajari kata baru. Mengeja (spelling) adalah keterampilan dasar yang selalu dipakai penutur Bahasa Inggris.",
  theory: [
    {
      heading: "The 26 Letters",
      content:
        "Bahasa Inggris memakai 26 huruf yang sama dengan alfabet Latin: A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z. Nama huruf dalam Bahasa Inggris berbeda dengan Bahasa Indonesia. Misalnya huruf “E” dibaca /iː/ (bunyi “i” panjang), bukan “e”. Huruf “I” dibaca /aɪ/ (bunyi “ai”), bukan “i”. Dengarkan dan tirukan setiap huruf dengan tombol audio.",
      bullets: [
        "A /eɪ/ — seperti “ei”",
        "E /iː/ — seperti “i” panjang",
        "I /aɪ/ — seperti “ai”",
        "O /oʊ/ — seperti “ou”",
        "U /juː/ — seperti “yu”",
      ],
    },
    {
      heading: "Vowels and Consonants",
      content:
        "Ada 5 huruf vokal (vowels): A, E, I, O, U. Huruf vokal adalah bunyi yang keluar tanpa hambatan di mulut. 21 huruf lainnya adalah konsonan (consonants). Huruf Y kadang berfungsi sebagai vokal, misalnya pada kata “happy” /ˈhæpi/ dan “gym” /dʒɪm/.",
      formula: "Vowels: A – E – I – O – U · Consonants: 21 huruf lainnya",
      bullets: [
        "Vowel sounds: /æ/, /e/, /ɪ/, /ɒ/, /ʌ/ — contoh: cat, bed, sit, hot, cup.",
        "Huruf Y bisa menjadi vokal: happy, baby, gym.",
      ],
    },
    {
      heading: "Sounds That Do Not Exist in Indonesian",
      content:
        "Beberapa bunyi Bahasa Inggris tidak ada dalam Bahasa Indonesia, jadi perlu latihan khusus. Bunyi /θ/ pada kata “think” dibuat dengan ujung lidah di antara gigi atas dan bawah, lalu tiup udara. Bunyi /ʃ/ pada “she” seperti “sy” tapi bibir lebih bulat. Bunyi /tʃ/ pada “chair” seperti “c” pada “cari”, tapi lebih kuat.",
      bullets: [
        "/θ/ — think, three, thank (lidah di antara gigi)",
        "/ð/ — this, that, mother (seperti /θ/ tapi bergetar)",
        "/ʃ/ — she, shop, fish (seperti “sy”)",
        "/tʃ/ — chair, teacher, watch (seperti “c”)",
        "/dʒ/ — job, jacket, bridge (seperti “j”)",
      ],
    },
    {
      heading: "Spelling Words Aloud",
      content:
        "Saat mengeja, ucapkan nama hurufnya, bukan bunyinya. Misalnya kata “book” dieja B-O-O-K: “bee – oh – oh – kay”. Dalam percakapan telepon, penutur asli sering mengeja nama dan alamat email. Latih mengeja namamu sendiri dan kata-kata sederhana.",
      formula: "book = B /biː/ – O /oʊ/ – O /oʊ/ – K /keɪ/",
    },
  ],
  commonMistakes: [
    {
      wrong: "Huruf “J” dibaca seperti “Y” dalam Bahasa Indonesia.",
      correct: "Huruf “J” dibaca /dʒeɪ/ — seperti “jei”. Contoh: job /dʒɒb/.",
      note: "Bunyi /dʒ/ mirip huruf “j” Indonesia, tetapi nama hurufnya berbeda.",
    },
    {
      wrong: "Huruf “V” dibaca seperti “F”.",
      correct: "“V” dibaca /viː/ dengan bibir bawah menyentuh gigi atas dan bergetar: very /ˈveri/. “F” tidak bergetar: fish /fɪʃ/.",
      note: "Rasakan getaran di tenggorokan saat mengucapkan /v/.",
    },
    {
      wrong: "“Three” diucapkan “tree”.",
      correct: "“Three” diucapkan /θriː/ — ujung lidah di antara gigi. “Tree” /triː/ artinya pohon.",
      note: "“Three” (tiga) dan “tree” (pohon) adalah kata yang berbeda.",
    },
    {
      wrong: "“E” dibaca “e” seperti dalam Bahasa Indonesia.",
      correct: "Huruf “E” dibaca /iː/ (bunyi “i” panjang). Kata “bed” /bed/ memakai bunyi /e/, bukan nama huruf E.",
      note: "Bedakan nama huruf dan bunyi huruf di dalam kata.",
    },
  ],
  vocabulary: [
    { word: "alphabet", translation: "alfabet", phonetic: "/ˈælfəbet/", example: "The English alphabet has 26 letters.", exampleTranslation: "Alfabet Bahasa Inggris memiliki 26 huruf." },
    { word: "letter", translation: "huruf", phonetic: "/ˈletər/", example: "The first letter of my name is D.", exampleTranslation: "Huruf pertama namaku adalah D." },
    { word: "spell", translation: "mengeja", phonetic: "/spel/", example: "Can you spell your name, please?", exampleTranslation: "Bisakah kamu mengeja namamu?" },
    { word: "pronounce", translation: "melafalkan", phonetic: "/prəˈnaʊns/", example: "How do you pronounce this word?", exampleTranslation: "Bagaimana kamu melafalkan kata ini?" },
    { word: "sound", translation: "bunyi / suara", phonetic: "/saʊnd/", example: "The sound /θ/ is difficult for me.", exampleTranslation: "Bunyi /θ/ sulit bagiku." },
    { word: "vowel", translation: "huruf vokal", phonetic: "/ˈvaʊəl/", example: "A, E, I, O, U are vowels.", exampleTranslation: "A, E, I, O, U adalah huruf vokal." },
    { word: "consonant", translation: "huruf konsonan", phonetic: "/ˈkɒnsənənt/", example: "B, C, D are consonants.", exampleTranslation: "B, C, D adalah huruf konsonan." },
    { word: "apple", translation: "apel", phonetic: "/ˈæpəl/", example: "I eat an apple every morning.", exampleTranslation: "Aku makan sebuah apel setiap pagi." },
    { word: "book", translation: "buku", phonetic: "/bʊk/", example: "This is my English book.", exampleTranslation: "Ini buku Bahasa Inggrisku." },
    { word: "cat", translation: "kucing", phonetic: "/kæt/", example: "The cat is on the chair.", exampleTranslation: "Kucing itu ada di atas kursi." },
    { word: "dog", translation: "anjing", phonetic: "/dɒɡ/", example: "My dog is very friendly.", exampleTranslation: "Anjingku sangat ramah." },
    { word: "house", translation: "rumah", phonetic: "/haʊs/", example: "We live in a small house.", exampleTranslation: "Kami tinggal di rumah kecil." },
    { word: "school", translation: "sekolah", phonetic: "/skuːl/", example: "The children go to school at seven.", exampleTranslation: "Anak-anak pergi ke sekolah jam tujuh." },
    { word: "teacher", translation: "guru", phonetic: "/ˈtiːtʃər/", example: "Our teacher is very kind.", exampleTranslation: "Guru kami sangat baik." },
    { word: "name", translation: "nama", phonetic: "/neɪm/", example: "What is your name?", exampleTranslation: "Siapa namamu?" },
  ],
  examples: [
    { en: "The letter A is the first letter of the alphabet.", id: "Huruf A adalah huruf pertama dalam alfabet." },
    { en: "Please spell your name for me.", id: "Tolong eja namamu untukku." },
    { en: "My name is Diyan. D-I-Y-A-N.", id: "Namaku Diyan. D-I-Y-A-N." },
    { en: "The word “cat” has three letters: C-A-T.", id: "Kata “cat” memiliki tiga huruf: C-A-T." },
    { en: "How do you pronounce the word “three”?", id: "Bagaimana kamu melafalkan kata “three”?" },
    { en: "A, E, I, O, U are vowels.", id: "A, E, I, O, U adalah huruf vokal." },
    { en: "B is a consonant.", id: "B adalah huruf konsonan." },
    { en: "Listen and repeat: apple, book, cat, dog.", id: "Dengarkan dan ulangi: apple, book, cat, dog." },
    { en: "The first letter of “house” is H.", id: "Huruf pertama dari “house” adalah H." },
    { en: "Can you say the alphabet from A to Z?", id: "Bisakah kamu mengucapkan alfabet dari A sampai Z?" },
  ],
  dialogueTitle: "At the Office — Spelling a Name",
  dialogue: [
    { speaker: "Anna", text: "Hello, what is your name?", translation: "Halo, siapa namamu?" },
    { speaker: "Budi", text: "My name is Budi Santoso.", translation: "Namaku Budi Santoso." },
    { speaker: "Anna", text: "Can you spell your first name, please?", translation: "Bisakah kamu mengeja nama depanmu?" },
    { speaker: "Budi", text: "Sure. B-U-D-I.", translation: "Tentu. B-U-D-I." },
    { speaker: "Anna", text: "Thank you. And your last name?", translation: "Terima kasih. Dan nama belakangmu?" },
    { speaker: "Budi", text: "S-A-N-T-O-S-O. Santoso.", translation: "S-A-N-T-O-S-O. Santoso." },
    { speaker: "Anna", text: "Perfect. Nice to meet you, Budi!", translation: "Sempurna. Senang bertemu denganmu, Budi!" },
    { speaker: "Budi", text: "Nice to meet you too, Anna.", translation: "Senang bertemu denganmu juga, Anna." },
  ],
  practice: [
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "How many letters are there in the English alphabet?",
      options: ["24", "25", "26", "27"],
      answer: "26",
      explanation: "Alfabet Bahasa Inggris memiliki 26 huruf, dari A sampai Z.",
    },
    {
      type: "fill",
      instruction: "Lengkapi huruf yang hilang.",
      question: "A, B, C, D, ___, F, G",
      answer: "E",
      explanation: "Urutan alfabet: A, B, C, D, E, F, G.",
    },
    {
      type: "arrange",
      instruction: "Susun huruf-huruf ini menjadi kata yang benar.",
      question: "b / o / o / k",
      answer: "book",
      explanation: "Huruf b-o-o-k membentuk kata “book” (buku).",
    },
    {
      type: "error",
      instruction: "Perbaiki kesalahan pelafalan berikut.",
      question: "“Three” diucapkan “tree”. Benar atau salah? Tulis pelafalan yang benar.",
      answer: "/θriː/",
      explanation: "“Three” diucapkan /θriː/ dengan lidah di antara gigi, bukan /triː/ (tree = pohon).",
    },
    {
      type: "translate",
      instruction: "Terjemahkan kalimat ini ke Bahasa Inggris.",
      question: "Bisakah kamu mengeja namamu?",
      answer: "Can you spell your name?",
      explanation: "“Bisakah kamu…” = “Can you…”, “mengeja” = “spell”, “namamu” = “your name”.",
    },
  ],
  summary: [
    "Alfabet Bahasa Inggris memiliki 26 huruf: A sampai Z.",
    "Lima huruf vokal: A, E, I, O, U. Sisanya konsonan.",
    "Nama huruf berbeda dengan bunyinya di dalam kata — contoh: huruf E dibaca /iː/, tetapi bunyi /e/ ada di kata “bed”.",
    "Bunyi /θ/, /ð/, /ʃ/, /tʃ/, /dʒ/ perlu latihan karena tidak ada dalam Bahasa Indonesia.",
    "Mengeja (spelling) memakai nama huruf: book = B-O-O-K.",
  ],
  keyVocabulary: ["alphabet", "letter", "spell", "pronounce", "sound", "vowel", "consonant"],
  grammarPoints: [
    "Tidak ada rumus tata bahasa khusus pada bab ini — fokusnya adalah bunyi dan huruf.",
    "Huruf kapital dipakai di awal kalimat dan untuk nama orang: Budi, Anna, English.",
  ],
  writingTask:
    "Tulis 5 kalimat dalam Bahasa Inggris: perkenalkan namamu, eja namamu huruf demi huruf, sebutkan 3 kata yang kamu pelajari hari ini, dan tulis satu kalimat tentang hal favoritmu. Contoh: “My name is Diyan. D-I-Y-A-N. My favourite word is “book”.”",
  readingPassage:
    "My name is Anna. I am a teacher. I teach English to beginners. My students learn the alphabet first. They learn the letters A to Z. Then they learn simple words: apple, book, cat, dog. Every morning, we say the alphabet together. The students listen and repeat. It is fun! English is a new language for them, but they learn fast.",
  readingQuestions: [
    {
      type: "mcq",
      question: "What is Anna's job?",
      options: ["She is a doctor.", "She is a teacher.", "She is a student.", "She is a driver."],
      answer: "She is a teacher.",
      explanation: "Teks mengatakan: “I am a teacher.”",
    },
    {
      type: "mcq",
      question: "What do Anna's students learn first?",
      options: ["Numbers", "The alphabet", "Grammar", "Songs"],
      answer: "The alphabet",
      explanation: "Teks mengatakan: “My students learn the alphabet first.”",
    },
    {
      type: "truefalse",
      question: "The students say the alphabet every morning.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Teks mengatakan: “Every morning, we say the alphabet together.”",
    },
  ],
  listeningText:
    "Hello! My name is Tom. T-O-M. I am from England. I am a student. I like apples and books. My teacher is Miss Anna. She is very kind. We learn English every day. Today we learn the alphabet: A, B, C, D, E, F, G. It is easy and fun!",
  listeningQuestions: [
    {
      type: "mcq",
      question: "How do you spell Tom's name?",
      options: ["T-O-M", "T-A-M", "T-O-N", "T-O-P"],
      answer: "T-O-M",
      explanation: "Audio mengatakan: “T-O-M”.",
    },
    {
      type: "mcq",
      question: "Where is Tom from?",
      options: ["Indonesia", "America", "England", "Australia"],
      answer: "England",
      explanation: "Audio mengatakan: “I am from England.”",
    },
    {
      type: "truefalse",
      question: "Tom's teacher is Miss Anna.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Audio mengatakan: “My teacher is Miss Anna.”",
    },
  ],
  quiz: [
    {
      type: "mcq",
      question: "Which letter comes after D?",
      options: ["C", "E", "F", "G"],
      answer: "E",
      explanation: "Urutan alfabet: A, B, C, D, E.",
    },
    {
      type: "mcq",
      question: "How many vowels are there in English?",
      options: ["3", "4", "5", "6"],
      answer: "5",
      explanation: "Lima huruf vokal: A, E, I, O, U.",
    },
    {
      type: "mcq",
      question: "Which word starts with the letter B?",
      options: ["apple", "book", "cat", "dog"],
      answer: "book",
      explanation: "“Book” dimulai dengan huruf B.",
    },
    {
      type: "truefalse",
      question: "The letter Y is always a consonant.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Y kadang berfungsi sebagai vokal, misalnya pada “happy” dan “gym”.",
    },
    {
      type: "fill",
      question: "Complete the alphabet: A, B, ___, D, E",
      answer: "C",
      explanation: "Urutan yang benar: A, B, C, D, E.",
    },
    {
      type: "mcq",
      question: "How do you pronounce the letter “E”?",
      options: ["/e/", "/iː/", "/ə/", "/aɪ/"],
      answer: "/iː/",
      explanation: "Nama huruf E dibaca /iː/ (bunyi “i” panjang).",
    },
    {
      type: "mcq",
      question: "Which word has the sound /θ/ at the beginning?",
      options: ["three", "tree", "tea", "top"],
      answer: "three",
      explanation: "“Three” /θriː/ dimulai dengan bunyi /θ/. “Tree” memakai /t/.",
    },
    {
      type: "arrange",
      question: "Arrange the letters to make a word: c / a / t",
      answer: "cat",
      explanation: "c-a-t membentuk kata “cat” (kucing).",
    },
    {
      type: "mcq",
      question: "Spell the word “dog”.",
      options: ["D-O-G", "D-O-C", "D-A-G", "D-O-K"],
      answer: "D-O-G",
      explanation: "“Dog” dieja D-O-G.",
    },
    {
      type: "truefalse",
      question: "“Fish” starts with the sound /ʃ/.",
      options: ["True", "False"],
      answer: "False",
      explanation: "“Fish” /fɪʃ/ dimulai dengan /f/. Bunyi /ʃ/ ada di akhir kata (sh). “She” dimulai dengan /ʃ/.",
    },
  ],
};
