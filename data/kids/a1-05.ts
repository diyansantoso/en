import type { KidsChapter } from "../../lib/types";

export const kidsChapter: KidsChapter = {
  chapterId: "a1-05",
  titleKid: "Tiga Teman Kecil: Am, Is, Are",
  intro:
    "Halo! Kenalkan tiga teman kecil kita: am, is, dan are. Mereka membantu kita membuat kalimat, misalnya 'I am happy' dan 'She is my teacher'. Ayo belajar memilih teman yang tepat!",
  objectives: [
    "Memilih am, is, atau are sesuai orangnya.",
    "Membuat kalimat pendek seperti I am happy dan They are my friends.",
    "Bertanya dan menjawab singkat, misalnya Are you ready? Yes, I am.",
  ],
  theory: [
    {
      heading: "Siapa Pasangan Am, Is, Are?",
      content:
        "Kata am hanya berpasangan dengan I (aku): I am a student. Kata is berpasangan dengan he (dia laki-laki), she (dia perempuan), dan it (benda/hewan): She is my teacher. Kata are berpasangan dengan you (kamu), we (kami/kita), dan they (mereka): They are my friends.",
      formula: "I + am · He/She/It + is · You/We/They + are",
      bullets: [
        "I am happy. (Aku senang.)",
        "He is my brother. (Dia kakakku.)",
        "We are at school. (Kami di sekolah.)",
      ],
    },
    {
      heading: "Bentuk Singkat yang Seru",
      content:
        "Kita bisa menyingkatnya supaya lebih cepat diucapkan. I am menjadi I'm. You are menjadi you're. She is menjadi she's. They are menjadi they're. Bentuk singkat ini sering dipakai saat berbicara dengan teman.",
      formula: "I'm · you're · he's · she's · it's · we're · they're",
      bullets: [
        "I'm Raka. (Aku Raka.)",
        "She's my friend. (Dia temanku.)",
        "They're happy. (Mereka senang.)",
      ],
    },
    {
      heading: "Kalimat Tidak dan Pertanyaan",
      content:
        "Untuk bilang 'tidak/bukan', tambah kata not: I am not tired. Is not bisa disingkat isn't, dan are not menjadi aren't. Untuk bertanya, tukar tempatnya: Are you ready? Jawab singkat saja: Yes, I am. atau No, I'm not.",
      formula: "am not · is not = isn't · are not = aren't · Are you …? → Yes, I am. / No, I'm not.",
      bullets: [
        "She isn't at home. (Dia tidak di rumah.)",
        "Is he your brother? Yes, he is. (Apakah dia kakakmu? Ya.)",
        "Are they ready? No, they aren't. (Apakah mereka siap? Belum.)",
      ],
    },
  ],
  commonMistakes: [
    {
      wrong: "I is happy.",
      correct: "I am happy.",
      note: "I selalu berpasangan dengan am, bukan is.",
    },
    {
      wrong: "They is my friends.",
      correct: "They are my friends.",
      note: "They (mereka) berpasangan dengan are karena orangnya banyak.",
    },
  ],
  vocabulary: [
    { word: "am", translation: "adalah (untuk I)", emoji: "🙋", example: "I am a student.", exampleTranslation: "Aku seorang murid." },
    { word: "is", translation: "adalah (untuk he/she/it)", emoji: "👧", example: "She is my teacher.", exampleTranslation: "Dia guruku." },
    { word: "are", translation: "adalah (untuk you/we/they)", emoji: "👨‍👩‍👧", example: "They are my friends.", exampleTranslation: "Mereka teman-temanku." },
    { word: "happy", translation: "senang", emoji: "😄", example: "I am happy today.", exampleTranslation: "Aku senang hari ini." },
    { word: "tired", translation: "lelah", emoji: "😴", example: "She is tired after playing.", exampleTranslation: "Dia lelah setelah bermain." },
    { word: "ready", translation: "siap", emoji: "✅", example: "Are you ready?", exampleTranslation: "Apakah kamu siap?" },
    { word: "here", translation: "di sini", emoji: "📍", example: "I am here, Miss!", exampleTranslation: "Aku di sini, Bu Guru!" },
    { word: "there", translation: "di sana", emoji: "👉", example: "The ball is there.", exampleTranslation: "Bolanya ada di sana." },
    { word: "at home", translation: "di rumah", emoji: "🏠", example: "My mother is at home.", exampleTranslation: "Ibuku di rumah." },
    { word: "at school", translation: "di sekolah", emoji: "🏫", example: "We are at school.", exampleTranslation: "Kami di sekolah." },
    { word: "not", translation: "tidak / bukan", emoji: "🚫", example: "I am not tired.", exampleTranslation: "Aku tidak lelah." },
    { word: "they", translation: "mereka", emoji: "🧑‍🤝‍🧑", example: "They are happy.", exampleTranslation: "Mereka senang." },
  ],
  examples: [
    { en: "I am a student.", id: "Aku seorang murid." },
    { en: "She is my teacher.", id: "Dia guruku." },
    { en: "He is my brother.", id: "Dia kakakku (laki-laki)." },
    { en: "They are my friends.", id: "Mereka teman-temanku." },
    { en: "We are at school.", id: "Kami di sekolah." },
    { en: "The cat is under the table.", id: "Kucing itu di bawah meja." },
    { en: "I am not tired. I am happy!", id: "Aku tidak lelah. Aku senang!" },
    { en: "Are you ready? Yes, I am.", id: "Apakah kamu siap? Ya, aku siap." },
  ],
  dialogueTitle: "Siap Bermain Bola?",
  dialogue: [
    { speaker: "Bima", text: "Hi, Raka! Are you ready to play football?", translation: "Hai, Raka! Apakah kamu siap bermain sepak bola?" },
    { speaker: "Raka", text: "Yes, I am ready. Where is Dika?", translation: "Ya, aku siap. Dika di mana?" },
    { speaker: "Bima", text: "He is at home. He is tired today.", translation: "Dia di rumah. Dia lelah hari ini." },
    { speaker: "Raka", text: "Oh, okay. Where is the ball?", translation: "Oh, baiklah. Bolanya di mana?" },
    { speaker: "Bima", text: "It is there, under the tree.", translation: "Bolanya di sana, di bawah pohon." },
    { speaker: "Raka", text: "Great! Sinta and Nadia are here too.", translation: "Hebat! Sinta dan Nadia juga di sini." },
    { speaker: "Bima", text: "They are ready. Let's play!", translation: "Mereka siap. Ayo bermain!" },
  ],
  practice: [
    {
      type: "mcq",
      instruction: "Pilih kata yang benar.",
      question: "I ___ happy today.",
      options: ["am", "is", "are"],
      answer: "am",
      explanation: "I selalu berpasangan dengan am: I am happy.",
    },
    {
      type: "fill",
      instruction: "Isi kata yang hilang (am/is/are).",
      question: "She ___ my best friend.",
      answer: "is",
      explanation: "She berpasangan dengan is: She is my best friend.",
    },
    {
      type: "mcq",
      instruction: "Pilih kata yang benar.",
      question: "They ___ at school.",
      options: ["am", "is", "are"],
      answer: "are",
      explanation: "They berpasangan dengan are: They are at school.",
    },
    {
      type: "arrange",
      instruction: "Susun kata menjadi kalimat yang benar.",
      question: "is / my / She / teacher",
      answer: "She is my teacher",
      explanation: "Urutan yang benar: She is my teacher (dia guruku).",
    },
    {
      type: "fill",
      instruction: "Isi kata yang hilang.",
      question: "Are you ready? Yes, I ___.",
      answer: "am",
      explanation: "Jawaban singkatnya: Yes, I am.",
    },
  ],
  summary: [
    "I berpasangan dengan am: I am happy.",
    "He, she, it berpasangan dengan is: She is my teacher.",
    "You, we, they berpasangan dengan are: They are my friends.",
    "Bentuk singkat: I'm, she's, they're. Bentuk tidak: isn't, aren't.",
  ],
  writingTask:
    "Tulis 4 kalimat tentang kamu dan temanmu memakai am, is, dan are. Contoh: I am Nadia. I am happy. Raka is my friend. We are at school.",
  readingPassage:
    "Putri is at school today, and she is in class four. Her teacher is Miss Ani. Miss Ani is kind and funny. Putri's friends are Raka and Sinta. They are happy at school. Putri is not tired. She is ready to learn English!",
  readingQuestions: [
    {
      type: "mcq",
      question: "Where is Putri today?",
      options: ["At home", "At school", "In the park"],
      answer: "At school",
      explanation: "Putri hari ini ada di sekolah (at school).",
    },
    {
      type: "mcq",
      question: "Who is Miss Ani?",
      options: ["Putri's friend", "Putri's teacher", "Putri's mother"],
      answer: "Putri's teacher",
      explanation: "Bu Ani adalah guru Putri.",
    },
    {
      type: "truefalse",
      question: "Putri is tired.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Salah. Putri tidak lelah, dia siap belajar Bahasa Inggris.",
    },
  ],
  listeningText:
    "Hello! I am Bima. I am eleven years old. My sister is Nadia. She is happy. We are at home with our cat.",
  listeningQuestions: [
    {
      type: "mcq",
      question: "Who is Nadia?",
      options: ["Bima's teacher", "Bima's sister", "Bima's friend"],
      answer: "Bima's sister",
      explanation: "Nadia adalah kakak/adik perempuan Bima (sister).",
    },
    {
      type: "mcq",
      question: "Where are Bima and Nadia?",
      options: ["At school", "At home", "In the park"],
      answer: "At home",
      explanation: "Mereka di rumah (at home) bersama kucing mereka.",
    },
    {
      type: "truefalse",
      question: "Bima is eleven years old.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Benar. Bima berumur sebelas tahun.",
    },
  ],
  quiz: [
    {
      type: "mcq",
      question: "He ___ my brother.",
      options: ["am", "is", "are"],
      answer: "is",
      explanation: "He berpasangan dengan is.",
    },
    {
      type: "fill",
      question: "We ___ at school.",
      answer: "are",
      explanation: "We berpasangan dengan are: We are at school.",
    },
    {
      type: "truefalse",
      question: "'I am happy' is correct.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Benar. I berpasangan dengan am.",
    },
    {
      type: "arrange",
      question: "Arrange the words: are / They / friends / my",
      answer: "They are my friends",
      explanation: "Urutan yang benar: They are my friends.",
    },
    {
      type: "mcq",
      question: "Which one is the short form of 'she is'?",
      options: ["She's", "She're", "She'm"],
      answer: "She's",
      explanation: "She is disingkat menjadi she's.",
    },
    {
      type: "fill",
      question: "Is he your brother? Yes, he ___.",
      answer: "is",
      explanation: "Jawaban singkatnya: Yes, he is.",
    },
    {
      type: "truefalse",
      question: "'They is happy' is correct.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Salah. Yang benar: They are happy.",
    },
    {
      type: "mcq",
      question: "I am not tired. The short form is: ___",
      options: ["I amn't tired.", "I'm not tired.", "I isn't tired."],
      answer: "I'm not tired.",
      explanation: "Bentuk singkatnya I'm not. Tidak ada kata amn't.",
    },
  ],
};
