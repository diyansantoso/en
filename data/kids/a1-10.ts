import type { KidsChapter } from "../../lib/types";

/** A1-10 versi anak · Seperti Apa Temanku? */
export const kidsChapter: KidsChapter = {
  chapterId: "a1-10",
  titleKid: "Seperti Apa Temanku?",
  intro:
    "Halo, teman baik! Setiap orang itu istimewa. Ada yang tinggi, ada yang lucu, ada yang pemalu. Di bab ini kamu belajar menceritakan seperti apa teman dan keluargamu dalam Bahasa Inggris. Selalu pakai kata yang baik, ya!",
  objectives: [
    "Menceritakan tinggi, rambut, dan mata seseorang.",
    "Menceritakan sifat baik teman dan keluarga.",
    "Memakai kata sifat sebelum kata benda, misalnya a kind teacher.",
  ],
  theory: [
    {
      heading: "Tinggi dan Badan",
      content:
        "Untuk menceritakan orang, pakai is lalu kata sifat. Tall artinya tinggi dan short artinya pendek. Strong artinya kuat. Tambahkan very untuk sangat, misalnya very tall.",
      formula: "Subjek + is + kata sifat — She is tall. He is strong.",
      bullets: [
        "My father is tall. — Ayahku tinggi.",
        "My little sister is short. — Adikku pendek.",
        "Raka is very strong. — Raka sangat kuat.",
      ],
    },
    {
      heading: "Rambut dan Mata",
      content:
        "Untuk rambut dan mata, pakai has untuk satu orang. Sebutkan panjang atau bentuknya dulu, lalu warnanya. Contohnya long black hair artinya rambut hitam yang panjang.",
      formula: "She has + long/short + warna + hair · He has + warna + eyes",
      bullets: [
        "Sinta has long black hair. — Sinta berambut hitam panjang.",
        "Dika has short curly hair. — Dika berambut keriting pendek.",
        "Nadia has big brown eyes. — Nadia bermata cokelat besar.",
        "My teacher wears glasses. — Guruku memakai kacamata.",
      ],
    },
    {
      heading: "Sifat Baik Teman Kita",
      content:
        "Sifat adalah hal baik di dalam hati seseorang. Kind artinya baik hati, friendly artinya ramah, funny artinya lucu, dan smart artinya pintar. Kata sifat diletakkan sebelum kata benda: a kind teacher, a funny friend.",
      formula: "a/an + kata sifat + kata benda — a kind teacher · a funny friend",
      bullets: [
        "kind — baik hati · friendly — ramah",
        "funny — lucu · smart — pintar",
        "shy — pemalu · brave — berani",
        "Putri is friendly and funny.",
      ],
    },
  ],
  commonMistakes: [
    {
      wrong: "She is a girl tall.",
      correct: "She is a tall girl.",
      note: "Kata sifat diletakkan sebelum kata benda: a tall girl.",
    },
    {
      wrong: "He have curly hair.",
      correct: "He has curly hair.",
      note: "Untuk he dan she, pakai has, bukan have.",
    },
  ],
  vocabulary: [
    { word: "tall", translation: "tinggi", emoji: "🦒", example: "My father is tall.", exampleTranslation: "Ayahku tinggi." },
    { word: "short", translation: "pendek", emoji: "🐰", example: "My little brother is short.", exampleTranslation: "Adik laki-lakiku pendek." },
    { word: "strong", translation: "kuat", emoji: "💪", example: "Raka is strong and healthy.", exampleTranslation: "Raka kuat dan sehat." },
    { word: "hair", translation: "rambut", emoji: "💇", example: "She has long black hair.", exampleTranslation: "Dia berambut hitam panjang." },
    { word: "curly", translation: "keriting", emoji: "🌀", example: "Dika has curly hair.", exampleTranslation: "Dika berambut keriting." },
    { word: "straight", translation: "lurus", emoji: "📏", example: "Putri has straight hair.", exampleTranslation: "Putri berambut lurus." },
    { word: "eyes", translation: "mata", emoji: "👀", example: "He has big brown eyes.", exampleTranslation: "Dia bermata cokelat besar." },
    { word: "glasses", translation: "kacamata", emoji: "👓", example: "My teacher wears glasses.", exampleTranslation: "Guruku memakai kacamata." },
    { word: "kind", translation: "baik hati", emoji: "💛", example: "My mother is very kind.", exampleTranslation: "Ibuku sangat baik hati." },
    { word: "friendly", translation: "ramah", emoji: "😊", example: "Nadia is friendly to everyone.", exampleTranslation: "Nadia ramah kepada semua orang." },
    { word: "funny", translation: "lucu", emoji: "😂", example: "My best friend is very funny.", exampleTranslation: "Sahabatku sangat lucu." },
    { word: "smart", translation: "pintar", emoji: "🧠", example: "Sinta is smart and helpful.", exampleTranslation: "Sinta pintar dan suka menolong." },
  ],
  examples: [
    { en: "My brother is tall and strong.", id: "Kakakku tinggi dan kuat." },
    { en: "She has long straight hair.", id: "Dia berambut lurus panjang." },
    { en: "He has short curly hair.", id: "Dia berambut keriting pendek." },
    { en: "My grandmother wears glasses.", id: "Nenekku memakai kacamata." },
    { en: "Bima is funny and friendly.", id: "Bima lucu dan ramah." },
    { en: "My teacher is a kind woman.", id: "Guruku adalah perempuan yang baik hati." },
    { en: "Nadia is shy but very smart.", id: "Nadia pemalu tetapi sangat pintar." },
    { en: "I am brave and I like to help.", id: "Aku berani dan suka menolong." },
  ],
  dialogueTitle: "Sahabat Baru Nadia",
  dialogue: [
    { speaker: "Mother", text: "Nadia, who is your new friend?", translation: "Nadia, siapa teman barumu?" },
    { speaker: "Nadia", text: "Her name is Putri, Mom. She is in my class.", translation: "Namanya Putri, Bu. Dia ada di kelasku." },
    { speaker: "Mother", text: "What does she look like?", translation: "Seperti apa dia?" },
    { speaker: "Nadia", text: "She is tall and she has long black hair.", translation: "Dia tinggi dan berambut hitam panjang." },
    { speaker: "Mother", text: "Is she friendly?", translation: "Apakah dia ramah?" },
    { speaker: "Nadia", text: "Yes, she is very friendly and funny.", translation: "Ya, dia sangat ramah dan lucu." },
    { speaker: "Mother", text: "She sounds like a good friend.", translation: "Dia terdengar seperti teman yang baik." },
    { speaker: "Nadia", text: "She is! We draw pictures together.", translation: "Memang! Kami menggambar bersama." },
  ],
  practice: [
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "Sinta has long ____ hair.",
      options: ["black", "tall", "kind"],
      answer: "black",
      explanation: "Warna rambut adalah black: long black hair.",
    },
    {
      type: "fill",
      instruction: "Isi titik-titik dengan have atau has.",
      question: "He ____ curly hair.",
      answer: "has",
      explanation: "Untuk he, pakai has.",
    },
    {
      type: "arrange",
      instruction: "Susun kata-kata ini menjadi kalimat yang benar.",
      question: "is / She / a / kind / teacher",
      answer: "She is a kind teacher",
      explanation: "Kata sifat sebelum kata benda: a kind teacher.",
    },
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "Raka always helps his friends. He is ____.",
      options: ["kind", "short", "curly"],
      answer: "kind",
      explanation: "Suka menolong teman artinya baik hati, kind.",
    },
    {
      type: "fill",
      instruction: "Isi titik-titik dengan kata sifat yang tepat.",
      question: "My father is ____. He is 180 centimetres.",
      answer: "tall",
      explanation: "Tinggi 180 cm artinya tall (tinggi).",
    },
  ],
  summary: [
    "Tall = tinggi, short = pendek, strong = kuat.",
    "Rambut dan mata memakai has: She has long black hair.",
    "Kind = baik hati, friendly = ramah, funny = lucu, smart = pintar.",
    "Kata sifat sebelum kata benda: a kind teacher, a funny friend.",
  ],
  writingTask:
    "Tulis 4 kalimat tentang sahabatmu. Contoh: My best friend is Sinta. She is tall. She has long black hair. She is kind and funny.",
  readingPassage:
    "Bima has a new friend at school. His name is Dika. Dika is short and he has curly hair. He wears glasses and he has big brown eyes. Dika is shy at first, but he is very funny. He is smart too and he helps Bima with mathematics. Bima is happy to have a kind new friend.",
  readingQuestions: [
    {
      type: "mcq",
      question: "What does Dika look like?",
      options: ["Tall with straight hair", "Short with curly hair and glasses", "Tall with long hair"],
      answer: "Short with curly hair and glasses",
      explanation: "Teks berkata: Dika is short and he has curly hair. He wears glasses.",
    },
    {
      type: "truefalse",
      question: "Dika is shy and never funny.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Dika pemalu pada awalnya, tetapi sangat lucu: he is very funny.",
    },
    {
      type: "mcq",
      question: "How does Dika help Bima?",
      options: ["With mathematics", "With football", "With drawing"],
      answer: "With mathematics",
      explanation: "Teks berkata: he helps Bima with mathematics.",
    },
  ],
  listeningText:
    "Hello! I am Putri. My best friend is Nadia. She is tall and slim. She has straight black hair and big eyes. Nadia is friendly and smart. She always helps me with English. I am shy, but Nadia makes me brave. I love my best friend!",
  listeningQuestions: [
    {
      type: "mcq",
      question: "What is Nadia's hair like?",
      options: ["Short and curly", "Straight and black", "Long and brown"],
      answer: "Straight and black",
      explanation: "Audio berkata: She has straight black hair.",
    },
    {
      type: "truefalse",
      question: "Putri is shy.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Audio berkata: I am shy, but Nadia makes me brave.",
    },
    {
      type: "mcq",
      question: "How does Nadia help Putri?",
      options: ["With English", "With mathematics", "With football"],
      answer: "With English",
      explanation: "Audio berkata: She always helps me with English.",
    },
  ],
  quiz: [
    {
      type: "mcq",
      question: "What is 'ramah' in English?",
      options: ["friendly", "funny", "shy"],
      answer: "friendly",
      explanation: "Ramah dalam Bahasa Inggris adalah friendly.",
    },
    {
      type: "truefalse",
      question: "'She is a girl tall' is correct.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Kata sifat sebelum kata benda: She is a tall girl.",
    },
    {
      type: "fill",
      question: "He ____ big brown eyes. (have / has)",
      answer: "has",
      explanation: "Untuk he, pakai has.",
    },
    {
      type: "arrange",
      question: "Arrange the words: has / She / long / hair / black",
      answer: "She has long black hair",
      explanation: "Urutan yang benar: She has long black hair.",
    },
    {
      type: "mcq",
      question: "My grandmother wears ____ to read books.",
      options: ["glasses", "eyes", "hair"],
      answer: "glasses",
      explanation: "Kacamata untuk membaca adalah glasses.",
    },
    {
      type: "fill",
      question: "Dika is ____. He makes everyone laugh.",
      answer: "funny",
      explanation: "Membuat semua orang tertawa artinya lucu, funny.",
    },
    {
      type: "truefalse",
      question: "'Curly' means rambut lurus.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Curly artinya keriting. Rambut lurus adalah straight hair.",
    },
    {
      type: "arrange",
      question: "Arrange the words: is / My / friend / best / kind / very",
      answer: "My best friend is very kind",
      explanation: "Urutan yang benar: My best friend is very kind.",
    },
  ],
};
