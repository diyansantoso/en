import type { KidsChapter } from "../../lib/types";

export const kidsChapter: KidsChapter = {
  chapterId: "a1-01",
  titleKid: "Petualangan Huruf ABC",
  intro:
    "Halo, teman hebat! Hari ini kita berpetualang dengan 26 huruf Bahasa Inggris. Kamu akan belajar menyebut huruf, mengeja namamu, dan mengenal huruf vokal. Pelan-pelan saja, kamu pasti bisa!",
  objectives: [
    "Menyebutkan 26 huruf alfabet Bahasa Inggris dengan berani.",
    "Mengeja nama dan kata sederhana, misalnya cat dan book.",
    "Membedakan huruf vokal dan huruf konsonan.",
  ],
  theory: [
    {
      heading: "Ada 26 Huruf",
      content:
        "Alfabet Bahasa Inggris punya 26 huruf, dari A sampai Z. Bunyi beberapa huruf berbeda dari Bahasa Indonesia. Contohnya, huruf A dibaca 'ei' dan huruf I dibaca 'ai'. Ayo sebutkan bersama: A, B, C, D, E, F, G!",
      formula: "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z = 26 huruf",
      bullets: [
        "A dibaca 'ei', E dibaca 'i', I dibaca 'ai'.",
        "G dibaca 'ji', J dibaca 'jei', Y dibaca 'wai'.",
        "Latihan sedikit setiap hari membuatmu makin lancar.",
      ],
    },
    {
      heading: "Huruf Vokal dan Konsonan",
      content:
        "Ada 5 huruf vokal: A, E, I, O, dan U. Huruf lainnya disebut konsonan, misalnya B, C, D, dan F. Huruf vokal itu seperti bintang di dalam kata, hampir semua kata punya huruf vokal.",
      formula: "Vokal: A – E – I – O – U · Konsonan: 21 huruf lainnya",
      bullets: [
        "Kata cat punya vokal A.",
        "Kata book punya vokal O dan O.",
        "Kata school punya vokal O dan O.",
      ],
    },
    {
      heading: "Mengeja Kata",
      content:
        "Mengeja artinya menyebut huruf satu per satu. Kalau guru bertanya 'How do you spell cat?', jawab 'C-A-T'. Kamu juga bisa mengeja namamu sendiri. Seru, kan?",
      formula: "How do you spell ...? → C – A – T",
      bullets: [
        "book = B – O – O – K",
        "dog = D – O – G",
        "Raka = R – A – K – A",
      ],
    },
  ],
  commonMistakes: [
    {
      wrong: "Huruf I dibaca 'i' seperti Bahasa Indonesia.",
      correct: "Huruf I dibaca 'ai', dan huruf E dibaca 'i'.",
      note: "Ingat pasangan ini: E = 'i', I = 'ai'. Jangan tertukar ya!",
    },
    {
      wrong: "Mengeja book menjadi B-U-K.",
      correct: "book dieja B – O – O – K.",
      note: "Dengarkan bunyinya, lalu ingat hurufnya. Kata book punya dua huruf O.",
    },
  ],
  vocabulary: [
    { word: "alphabet", translation: "alfabet", emoji: "🔤", example: "The alphabet has 26 letters.", exampleTranslation: "Alfabet punya 26 huruf." },
    { word: "letter", translation: "huruf", emoji: "🔠", example: "The first letter of my name is R.", exampleTranslation: "Huruf pertama namaku adalah R." },
    { word: "spell", translation: "mengeja", emoji: "✏️", example: "Can you spell your name?", exampleTranslation: "Bisakah kamu mengeja namamu?" },
    { word: "pronounce", translation: "melafalkan", emoji: "🗣️", example: "How do you pronounce this word?", exampleTranslation: "Bagaimana kamu melafalkan kata ini?" },
    { word: "sound", translation: "bunyi", emoji: "🔊", example: "The letter A has a fun sound.", exampleTranslation: "Huruf A punya bunyi yang seru." },
    { word: "vowel", translation: "huruf vokal", emoji: "🅰️", example: "A, E, I, O, U are vowels.", exampleTranslation: "A, E, I, O, U adalah huruf vokal." },
    { word: "consonant", translation: "huruf konsonan", emoji: "🔡", example: "B, C, and D are consonants.", exampleTranslation: "B, C, dan D adalah huruf konsonan." },
    { word: "apple", translation: "apel", emoji: "🍎", example: "I eat an apple at school.", exampleTranslation: "Aku makan apel di sekolah." },
    { word: "book", translation: "buku", emoji: "📚", example: "This is my English book.", exampleTranslation: "Ini buku Bahasa Inggrisku." },
    { word: "cat", translation: "kucing", emoji: "🐱", example: "My cat is small and cute.", exampleTranslation: "Kucingku kecil dan lucu." },
    { word: "school", translation: "sekolah", emoji: "🏫", example: "I go to school with Sinta.", exampleTranslation: "Aku pergi ke sekolah bersama Sinta." },
    { word: "teacher", translation: "guru", emoji: "👩‍🏫", example: "My teacher is very kind.", exampleTranslation: "Guruku sangat baik." },
  ],
  examples: [
    { en: "The alphabet has 26 letters.", id: "Alfabet punya 26 huruf." },
    { en: "A, E, I, O, U are vowels.", id: "A, E, I, O, U adalah huruf vokal." },
    { en: "How do you spell your name?", id: "Bagaimana kamu mengeja namamu?" },
    { en: "My name is Raka. R-A-K-A.", id: "Namaku Raka. R-A-K-A." },
    { en: "Cat is C-A-T.", id: "Cat dieja C-A-T." },
    { en: "The first letter of apple is A.", id: "Huruf pertama kata apple adalah A." },
    { en: "B is a consonant.", id: "B adalah huruf konsonan." },
    { en: "Please pronounce this word slowly.", id: "Tolong lafalkan kata ini pelan-pelan." },
  ],
  dialogueTitle: "Mengeja Nama di Kelas",
  dialogue: [
    { speaker: "Teacher", text: "Good morning, Raka. How do you spell your name?", translation: "Selamat pagi, Raka. Bagaimana kamu mengeja namamu?" },
    { speaker: "Raka", text: "R-A-K-A, Miss.", translation: "R-A-K-A, Bu Guru." },
    { speaker: "Teacher", text: "Great! Sinta, how do you spell cat?", translation: "Hebat! Sinta, bagaimana kamu mengeja cat?" },
    { speaker: "Sinta", text: "C-A-T. Cat!", translation: "C-A-T. Cat!" },
    { speaker: "Teacher", text: "Very good. What are the vowels?", translation: "Bagus sekali. Apa saja huruf vokalnya?" },
    { speaker: "Raka", text: "A, E, I, O, U!", translation: "A, E, I, O, U!" },
    { speaker: "Teacher", text: "Excellent, children!", translation: "Luar biasa, anak-anak!" },
  ],
  practice: [
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "How many letters are in the English alphabet?",
      options: ["24", "25", "26", "27"],
      answer: "26",
      explanation: "Alfabet Bahasa Inggris punya 26 huruf, dari A sampai Z.",
    },
    {
      type: "mcq",
      instruction: "Pilih huruf vokal.",
      question: "Which letter is a vowel?",
      options: ["B", "E", "F", "G"],
      answer: "E",
      explanation: "Huruf vokal adalah A, E, I, O, U. Jadi jawabannya E.",
    },
    {
      type: "fill",
      instruction: "Isi kata yang hilang.",
      question: "Cat is C-A-___.",
      answer: "T",
      explanation: "Kata cat dieja C-A-T.",
    },
    {
      type: "arrange",
      instruction: "Susun kata menjadi kalimat yang benar.",
      question: "Sinta / spells / her / name",
      answer: "Sinta spells her name",
      explanation: "Urutan yang benar: Sinta spells her name (Sinta mengeja namanya).",
    },
    {
      type: "fill",
      instruction: "Isi kata yang hilang.",
      question: "A, E, I, O, U are ___.",
      answer: "vowels",
      explanation: "A, E, I, O, U adalah vowels (huruf vokal).",
    },
  ],
  summary: [
    "Alfabet Bahasa Inggris punya 26 huruf, dari A sampai Z.",
    "Huruf vokal ada 5: A, E, I, O, U.",
    "Huruf selain vokal disebut konsonan.",
    "Mengeja artinya menyebut huruf satu per satu, misalnya C-A-T.",
  ],
  writingTask:
    "Tulis namamu, lalu eja namamu huruf demi huruf. Setelah itu, tulis 3 kata kesukaanmu dalam Bahasa Inggris dan eja juga. Contoh: Raka = R-A-K-A. Cat = C-A-T.",
  readingPassage:
    "Raka is in class five. Today, his teacher teaches the alphabet. Raka spells his name: R-A-K-A. Sinta spells the word book: B-O-O-K. Then they sing the ABC song together. Raka is happy. Learning letters is fun!",
  readingQuestions: [
    {
      type: "mcq",
      question: "What does Raka spell?",
      options: ["His name", "The word book", "The word cat"],
      answer: "His name",
      explanation: "Di cerita, Raka mengeja namanya: R-A-K-A.",
    },
    {
      type: "mcq",
      question: "Which word does Sinta spell?",
      options: ["Cat", "Book", "Apple"],
      answer: "Book",
      explanation: "Sinta mengeja kata book: B-O-O-K.",
    },
    {
      type: "truefalse",
      question: "Raka and Sinta sing the ABC song together.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Benar. Mereka menyanyikan lagu ABC bersama.",
    },
  ],
  listeningText:
    "Hello! I am Nadia. My name is N-A-D-I-A. I have a cat. Cat is C-A-T. I love the alphabet!",
  listeningQuestions: [
    {
      type: "mcq",
      question: "What is the girl's name?",
      options: ["Sinta", "Nadia", "Putri"],
      answer: "Nadia",
      explanation: "Dia berkata: I am Nadia.",
    },
    {
      type: "mcq",
      question: "How does she spell cat?",
      options: ["C-A-T", "K-A-T", "C-E-T"],
      answer: "C-A-T",
      explanation: "Cat dieja C-A-T.",
    },
    {
      type: "truefalse",
      question: "Nadia has a dog.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Salah. Nadia punya kucing (cat), bukan anjing.",
    },
  ],
  quiz: [
    {
      type: "mcq",
      question: "Which letter comes after B?",
      options: ["A", "C", "D", "E"],
      answer: "C",
      explanation: "Urutannya A, B, C. Jadi setelah B adalah C.",
    },
    {
      type: "mcq",
      question: "Which one is a consonant?",
      options: ["A", "I", "O", "F"],
      answer: "F",
      explanation: "A, I, O adalah vokal. F adalah konsonan.",
    },
    {
      type: "truefalse",
      question: "The English alphabet has 26 letters.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Benar, ada 26 huruf dari A sampai Z.",
    },
    {
      type: "fill",
      question: "Book is B-O-O-___.",
      answer: "K",
      explanation: "Kata book dieja B-O-O-K.",
    },
    {
      type: "arrange",
      question: "Arrange the words: spells / Dika / dog / the / word",
      answer: "Dika spells the word dog",
      explanation: "Urutan yang benar: Dika spells the word dog.",
    },
    {
      type: "mcq",
      question: "How do you spell apple?",
      options: ["A-P-P-L-E", "A-P-L-E", "E-P-P-L-E"],
      answer: "A-P-P-L-E",
      explanation: "Apple dieja A-P-P-L-E, dengan dua huruf P.",
    },
    {
      type: "truefalse",
      question: "The letter U is a vowel.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Benar. Vokal adalah A, E, I, O, U.",
    },
    {
      type: "fill",
      question: "The first letter of school is ___.",
      answer: "S",
      explanation: "Kata school diawali huruf S.",
    },
  ],
};
