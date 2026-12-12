import type { KidsChapter } from "../../lib/types";

export const kidsChapter: KidsChapter = {
  chapterId: "a1-02",
  titleKid: "Halo, Teman Baru!",
  intro:
    "Halo! Di bab ini kamu belajar menyapa guru dan teman dalam Bahasa Inggris. Kamu juga belajar memperkenalkan namamu. Senyum dan sapa dengan berani, ya!",
  objectives: [
    "Menyapa orang pada pagi, siang, dan malam hari.",
    "Memperkenalkan diri dengan menyebutkan nama dan asal kota.",
    "Menanyakan kabar teman dan menjawabnya dengan sopan.",
  ],
  theory: [
    {
      heading: "Sapaan Sesuai Waktu",
      content:
        "Sapaan berubah mengikuti waktu. Pagi hari kita bilang 'Good morning'. Siang sampai sore kita bilang 'Good afternoon'. Malam hari saat bertemu kita bilang 'Good evening'. Kalau mau tidur, bilang 'Good night'.",
      formula: "Pagi: Good morning · Siang/sore: Good afternoon · Malam: Good evening · Mau tidur: Good night",
      bullets: [
        "Good morning, Miss Ani! (di sekolah pagi hari)",
        "Good afternoon, Bima! (sepulang sekolah)",
        "Good night, Mom! (sebelum tidur)",
      ],
    },
    {
      heading: "Menanyakan Kabar",
      content:
        "Untuk menanyakan kabar teman, bilang 'How are you?'. Jawabnya bisa 'I am fine, thank you' kalau kamu baik-baik saja. Kalau kamu senang, bilang 'I am happy!'. Jangan lupa tersenyum.",
      formula: "How are you? → I am fine, thank you. / I am happy!",
      bullets: [
        "How are you today? = Apa kabarmu hari ini?",
        "I am fine = Aku baik-baik saja.",
        "Thank you = Terima kasih.",
      ],
    },
    {
      heading: "Memperkenalkan Diri",
      content:
        "Saat bertemu teman baru, sebutkan namamu: 'Hello, my name is Putri.' Kamu juga bisa bilang asal kotamu: 'I am from Denpasar.' Untuk memperkenalkan teman, bilang 'This is my friend, Dika.' Lalu ucapkan 'Nice to meet you!' artinya senang bertemu denganmu.",
      formula: "My name is + nama · I am from + kota · This is my friend + nama",
      bullets: [
        "Hello, my name is Putri.",
        "I am from Denpasar.",
        "Nice to meet you!",
      ],
    },
  ],
  commonMistakes: [
    {
      wrong: "Good night, Miss! (diucapkan saat tiba di sekolah pagi hari)",
      correct: "Good morning, Miss!",
      note: "Good night hanya untuk pamit di malam hari atau sebelum tidur. Pagi hari pakai Good morning.",
    },
    {
      wrong: "My name Putri.",
      correct: "My name is Putri.",
      note: "Jangan lupa kata 'is' di tengah. My name is + namamu.",
    },
  ],
  vocabulary: [
    { word: "hello", translation: "halo", emoji: "👋", example: "Hello, my name is Bima.", exampleTranslation: "Halo, namaku Bima." },
    { word: "hi", translation: "hai", emoji: "😊", example: "Hi, Sinta! How are you?", exampleTranslation: "Hai, Sinta! Apa kabar?" },
    { word: "good morning", translation: "selamat pagi", emoji: "🌅", example: "Good morning, Miss Ani!", exampleTranslation: "Selamat pagi, Bu Ani!" },
    { word: "good afternoon", translation: "selamat siang / sore", emoji: "☀️", example: "Good afternoon, Raka!", exampleTranslation: "Selamat siang, Raka!" },
    { word: "good evening", translation: "selamat malam", emoji: "🌙", example: "Good evening, Grandma!", exampleTranslation: "Selamat malam, Nenek!" },
    { word: "goodbye", translation: "selamat tinggal", emoji: "👋", example: "Goodbye, see you tomorrow!", exampleTranslation: "Selamat tinggal, sampai jumpa besok!" },
    { word: "please", translation: "tolong / silakan", emoji: "🙏", example: "Please sit down, Dika.", exampleTranslation: "Silakan duduk, Dika." },
    { word: "thank you", translation: "terima kasih", emoji: "💛", example: "Thank you for the pencil!", exampleTranslation: "Terima kasih untuk pensilnya!" },
    { word: "sorry", translation: "maaf", emoji: "🥺", example: "Sorry, I am late.", exampleTranslation: "Maaf, aku terlambat." },
    { word: "friend", translation: "teman", emoji: "🧑‍🤝‍🧑", example: "Nadia is my best friend.", exampleTranslation: "Nadia adalah teman baikku." },
    { word: "name", translation: "nama", emoji: "🏷️", example: "What is your name?", exampleTranslation: "Siapa namamu?" },
    { word: "fine", translation: "baik-baik saja", emoji: "👍", example: "I am fine, thank you.", exampleTranslation: "Aku baik-baik saja, terima kasih." },
  ],
  examples: [
    { en: "Good morning, Miss Ani!", id: "Selamat pagi, Bu Ani!" },
    { en: "Hello, my name is Putri.", id: "Halo, namaku Putri." },
    { en: "I am from Denpasar.", id: "Aku dari Denpasar." },
    { en: "How are you today?", id: "Apa kabarmu hari ini?" },
    { en: "I am fine, thank you.", id: "Aku baik-baik saja, terima kasih." },
    { en: "This is my friend, Dika.", id: "Ini temanku, Dika." },
    { en: "Nice to meet you!", id: "Senang bertemu denganmu!" },
    { en: "Goodbye! See you tomorrow.", id: "Selamat tinggal! Sampai jumpa besok." },
  ],
  dialogueTitle: "Teman Baru di Sekolah",
  dialogue: [
    { speaker: "Teacher", text: "Good morning, children! This is Nadia.", translation: "Selamat pagi, anak-anak! Ini Nadia." },
    { speaker: "Nadia", text: "Hello, my name is Nadia. I am from Denpasar.", translation: "Halo, namaku Nadia. Aku dari Denpasar." },
    { speaker: "Raka", text: "Hi, Nadia! My name is Raka. Nice to meet you!", translation: "Hai, Nadia! Namaku Raka. Senang bertemu denganmu!" },
    { speaker: "Nadia", text: "Nice to meet you too, Raka. How are you?", translation: "Senang bertemu denganmu juga, Raka. Apa kabar?" },
    { speaker: "Raka", text: "I am fine, thank you. Welcome to our school!", translation: "Aku baik, terima kasih. Selamat datang di sekolah kami!" },
    { speaker: "Nadia", text: "Thank you, Raka!", translation: "Terima kasih, Raka!" },
    { speaker: "Teacher", text: "Please sit here, Nadia.", translation: "Silakan duduk di sini, Nadia." },
  ],
  practice: [
    {
      type: "mcq",
      instruction: "Pilih sapaan yang tepat untuk pagi hari di sekolah.",
      question: "It is 7 in the morning at school. You say: ___",
      options: ["Good night, Miss!", "Good morning, Miss!", "Goodbye, Miss!"],
      answer: "Good morning, Miss!",
      explanation: "Pagi hari sapaannya Good morning.",
    },
    {
      type: "fill",
      instruction: "Isi kata yang hilang.",
      question: "Hello, my name ___ Sinta.",
      answer: "is",
      explanation: "Pola yang benar: My name is + nama.",
    },
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "How are you?",
      options: ["I am fine, thank you.", "My name is fine.", "Goodbye, fine."],
      answer: "I am fine, thank you.",
      explanation: "Jawaban untuk How are you? adalah I am fine, thank you.",
    },
    {
      type: "arrange",
      instruction: "Susun kata menjadi kalimat yang benar.",
      question: "meet / Nice / you / to",
      answer: "Nice to meet you",
      explanation: "Urutan yang benar: Nice to meet you (senang bertemu denganmu).",
    },
    {
      type: "fill",
      instruction: "Isi kata yang hilang.",
      question: "Goodbye! See you ___.",
      answer: "tomorrow",
      explanation: "See you tomorrow artinya sampai jumpa besok.",
    },
  ],
  summary: [
    "Pagi: Good morning. Siang/sore: Good afternoon. Malam: Good evening.",
    "Good night dipakai saat pamit malam hari atau sebelum tidur.",
    "Perkenalkan diri dengan My name is ... dan I am from ...",
    "Tanyakan kabar dengan How are you? dan jawab I am fine, thank you.",
  ],
  writingTask:
    "Tulis perkenalan dirimu dalam 3 kalimat Bahasa Inggris. Contoh: Hello, my name is Bima. I am from Denpasar. Nice to meet you!",
  readingPassage:
    "Today is Nadia's first day at a new school, and she is a little shy. In the morning, she says, 'Good morning, Miss Ani.' Then Raka smiles and says, 'Hi, my name is Raka.' Nadia says, 'Hello, Raka, nice to meet you.' Now Nadia has a new friend. She is happy!",
  readingQuestions: [
    {
      type: "mcq",
      question: "Who is the new student?",
      options: ["Raka", "Nadia", "Miss Ani"],
      answer: "Nadia",
      explanation: "Hari ini adalah hari pertama Nadia di sekolah baru.",
    },
    {
      type: "mcq",
      question: "What does Nadia say to her teacher?",
      options: ["Good night, Miss Ani.", "Goodbye, Miss Ani.", "Good morning, Miss Ani."],
      answer: "Good morning, Miss Ani.",
      explanation: "Di pagi hari Nadia menyapa gurunya dengan Good morning.",
    },
    {
      type: "truefalse",
      question: "Nadia is happy at the end of the story.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Benar. Nadia senang karena punya teman baru.",
    },
  ],
  listeningText:
    "Good morning! My name is Dika. I am from Denpasar. This is my friend, Putri. We go to school together.",
  listeningQuestions: [
    {
      type: "mcq",
      question: "What is the boy's name?",
      options: ["Raka", "Dika", "Bima"],
      answer: "Dika",
      explanation: "Dia berkata: My name is Dika.",
    },
    {
      type: "mcq",
      question: "Where is Dika from?",
      options: ["Jakarta", "Denpasar", "Surabaya"],
      answer: "Denpasar",
      explanation: "Dika berkata: I am from Denpasar.",
    },
    {
      type: "truefalse",
      question: "Putri is Dika's friend.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Benar. Dika bilang: This is my friend, Putri.",
    },
  ],
  quiz: [
    {
      type: "mcq",
      question: "It is evening. You meet your grandmother. You say: ___",
      options: ["Good morning, Grandma!", "Good evening, Grandma!", "Goodbye, Grandma!"],
      answer: "Good evening, Grandma!",
      explanation: "Malam hari saat bertemu, sapaannya Good evening.",
    },
    {
      type: "fill",
      question: "What is your ___? My name is Sinta.",
      answer: "name",
      explanation: "What is your name? artinya siapa namamu?",
    },
    {
      type: "truefalse",
      question: "We say 'Good night' before we sleep.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Benar. Good night diucapkan sebelum tidur.",
    },
    {
      type: "arrange",
      question: "Arrange the words: from / I / Denpasar / am",
      answer: "I am from Denpasar",
      explanation: "Urutan yang benar: I am from Denpasar.",
    },
    {
      type: "mcq",
      question: "Your friend gives you a pencil. You say: ___",
      options: ["Sorry!", "Thank you!", "Goodbye!"],
      answer: "Thank you!",
      explanation: "Kalau diberi sesuatu, ucapkan Thank you (terima kasih).",
    },
    {
      type: "fill",
      question: "How are you? I am ___, thank you.",
      answer: "fine",
      explanation: "Jawaban yang umum: I am fine, thank you.",
    },
    {
      type: "truefalse",
      question: "'This is my friend' is for introducing your friend.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Benar. This is my friend dipakai untuk memperkenalkan teman.",
    },
    {
      type: "mcq",
      question: "You are late to class. You say: ___",
      options: ["Sorry, Miss.", "Welcome, Miss.", "Good night, Miss."],
      answer: "Sorry, Miss.",
      explanation: "Kalau terlambat, ucapkan Sorry (maaf).",
    },
  ],
};
