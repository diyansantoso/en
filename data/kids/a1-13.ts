import type { KidsChapter } from "../../lib/types";

/** A1-13 versi anak · School and Classroom — benda di kelas, this/that/these/those, perintah guru, mata pelajaran. */
export const kidsChapter: KidsChapter = {
  chapterId: "a1-13",
  titleKid: "Serunya di Kelas Kita",
  intro:
    "Halo, anak pintar! Hari ini kita belajar tentang sekolah dan ruang kelas. Kamu akan belajar nama benda-benda di tasmu, cara menunjuk benda yang dekat dan jauh, dan kata-kata yang sering diucapkan guru. Ayo semangat!",
  objectives: [
    "Menyebutkan nama benda-benda di kelas dalam Bahasa Inggris.",
    "Menunjuk benda dengan this, that, these, dan those.",
    "Memahami perintah guru dan menyebutkan mata pelajaran kesukaan.",
  ],
  theory: [
    {
      heading: "Benda-Benda di Kelas",
      content:
        "Di dalam tasmu ada banyak benda seru: a book (buku), a pen (pena), a pencil (pensil), dan an eraser (penghapus). Di kelas ada a board (papan tulis) dan a desk (meja belajar). Gurumu adalah teacher, dan kamu adalah student (murid).",
      formula: "book · pen · pencil · eraser · ruler · bag · desk · board",
      bullets: [
        "This is my bag. (Ini tasku.)",
        "I have a pencil and an eraser. (Aku punya pensil dan penghapus.)",
        "The teacher writes on the board. (Guru menulis di papan tulis.)",
      ],
    },
    {
      heading: "Menunjuk Benda: This, That, These, Those",
      content:
        "Kalau bendanya dekat dan hanya satu, bilang \"This is...\". Kalau jauh dan satu, bilang \"That is...\". Kalau dekat dan banyak, bilang \"These are...\". Kalau jauh dan banyak, bilang \"Those are...\".",
      formula: "This is my book. · That is the board. · These are my pens. · Those are my friends.",
      bullets: [
        "Dekat, satu: This is my pencil.",
        "Jauh, satu: That is our classroom.",
        "Dekat, banyak: These are my books.",
        "Jauh, banyak: Those are the students.",
      ],
    },
    {
      heading: "Perintah Guru dan Mata Pelajaran",
      content:
        "Guru sering memberi perintah pendek, misalnya \"Open your book\" (Buka bukumu) dan \"Listen, please\" (Dengarkan, ya). Kalau dilarang, ada kata don't: \"Don't run in the classroom.\" Kamu juga bisa bilang mata pelajaran kesukaanmu: \"My favourite subject is English.\"",
      formula: "Open your book. · Sit down. · Don't run. · My favourite subject is English.",
      bullets: [
        "Open your book. (Buka bukumu.)",
        "Listen to the teacher. (Dengarkan guru.)",
        "Don't talk, please. (Jangan bicara, ya.)",
        "I have English on Monday. (Aku ada pelajaran Bahasa Inggris hari Senin.)",
      ],
    },
  ],
  commonMistakes: [
    {
      wrong: "This is my books.",
      correct: "These are my books.",
      note: "Books itu banyak dan dekat, jadi pakai These are.",
    },
    {
      wrong: "Don't to run in the classroom.",
      correct: "Don't run in the classroom.",
      note: "Setelah don't, langsung kata kerja tanpa to: Don't run.",
    },
  ],
  vocabulary: [
    { word: "classroom", translation: "ruang kelas", emoji: "🏫", example: "Our classroom is clean and bright.", exampleTranslation: "Ruang kelas kami bersih dan terang." },
    { word: "teacher", translation: "guru", emoji: "👩‍🏫", example: "Our teacher is kind and funny.", exampleTranslation: "Guru kami baik dan lucu." },
    { word: "student", translation: "murid", emoji: "🧑‍🎓", example: "There are thirty students in my class.", exampleTranslation: "Ada tiga puluh murid di kelasku." },
    { word: "book", translation: "buku", emoji: "📖", example: "This is my English book.", exampleTranslation: "Ini buku Bahasa Inggrisku." },
    { word: "notebook", translation: "buku catatan", emoji: "📓", example: "I write new words in my notebook.", exampleTranslation: "Aku menulis kata baru di buku catatanku." },
    { word: "pen", translation: "pena", emoji: "🖊️", example: "These are my pens.", exampleTranslation: "Ini pena-penaku." },
    { word: "pencil", translation: "pensil", emoji: "✏️", example: "Can I borrow your pencil?", exampleTranslation: "Bolehkah aku meminjam pensilmu?" },
    { word: "eraser", translation: "penghapus", emoji: "🧽", example: "My eraser is in my bag.", exampleTranslation: "Penghapusku ada di dalam tasku." },
    { word: "ruler", translation: "penggaris", emoji: "📏", example: "That is Sinta's ruler.", exampleTranslation: "Itu penggaris milik Sinta." },
    { word: "bag", translation: "tas", emoji: "🎒", example: "My bag is red and blue.", exampleTranslation: "Tasku berwarna merah dan biru." },
    { word: "desk", translation: "meja belajar", emoji: "🪑", example: "My book is on the desk.", exampleTranslation: "Bukuku ada di atas meja belajar." },
    { word: "homework", translation: "pekerjaan rumah (PR)", emoji: "📚", example: "I do my homework after school.", exampleTranslation: "Aku mengerjakan PR setelah pulang sekolah." },
  ],
  examples: [
    { en: "This is my pencil.", id: "Ini pensilku." },
    { en: "That is the board.", id: "Itu papan tulis." },
    { en: "These are my books.", id: "Ini buku-bukuku." },
    { en: "Those are my friends.", id: "Itu teman-temanku." },
    { en: "Open your book, please.", id: "Buka bukumu, ya." },
    { en: "Don't run in the classroom.", id: "Jangan berlari di ruang kelas." },
    { en: "My favourite subject is English.", id: "Mata pelajaran kesukaanku adalah Bahasa Inggris." },
    { en: "I have maths on Tuesday.", id: "Aku ada pelajaran matematika hari Selasa." },
  ],
  dialogueTitle: "Pelajaran Bahasa Inggris Dimulai",
  dialogue: [
    { speaker: "Teacher", text: "Good morning, students! Sit down, please.", translation: "Selamat pagi, anak-anak! Silakan duduk." },
    { speaker: "Students", text: "Good morning, Miss Ani!", translation: "Selamat pagi, Bu Ani!" },
    { speaker: "Teacher", text: "Open your English book. This is page ten.", translation: "Buka buku Bahasa Inggrismu. Ini halaman sepuluh." },
    { speaker: "Nadia", text: "Miss, can I borrow a pencil?", translation: "Bu, bolehkah aku meminjam pensil?" },
    { speaker: "Teacher", text: "Yes. Those pencils on my desk are for you.", translation: "Boleh. Pensil-pensil di meja saya itu untukmu." },
    { speaker: "Nadia", text: "Thank you, Miss. English is my favourite subject!", translation: "Terima kasih, Bu. Bahasa Inggris adalah mata pelajaran kesukaanku!" },
    { speaker: "Teacher", text: "Great! Now listen and repeat after me.", translation: "Hebat! Sekarang dengarkan dan tirukan saya." },
  ],
  practice: [
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "___ is my book. (dekat, satu)",
      options: ["This", "These", "Those"],
      answer: "This",
      explanation: "Benda dekat dan satu memakai This is.",
    },
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "___ are my friends. (jauh, banyak)",
      options: ["That", "This", "Those"],
      answer: "Those",
      explanation: "Benda jauh dan banyak memakai Those are.",
    },
    {
      type: "fill",
      instruction: "Isi bagian kosong dengan kata yang tepat.",
      question: "___ run in the classroom!",
      answer: "Don't",
      explanation: "Larangan memakai Don't + kata kerja: Don't run.",
    },
    {
      type: "fill",
      instruction: "Isi bagian kosong dengan kata yang tepat.",
      question: "My favourite ___ is English.",
      answer: "subject",
      explanation: "Mata pelajaran adalah subject.",
    },
    {
      type: "arrange",
      instruction: "Susun kata-kata ini menjadi kalimat yang benar.",
      question: "are / these / pens / my",
      answer: "These are my pens",
      explanation: "Urutan yang benar: These are my pens.",
    },
  ],
  summary: [
    "Book, pen, pencil, eraser, dan ruler adalah benda di tasmu.",
    "This/that untuk satu benda, these/those untuk banyak benda.",
    "Perintah guru itu pendek: Open your book. Listen, please.",
    "Bilang mata pelajaran kesukaanmu: My favourite subject is English.",
  ],
  writingTask:
    "Tulis 4 kalimat tentang kelasmu. Contoh: This is my classroom. These are my books. My teacher is kind. My favourite subject is English.",
  readingPassage:
    "Bima is a student in grade five. His classroom is big and clean. There are twenty desks and a big board. Bima has a blue bag, three books, and two pencils. His favourite subject is maths. After school, Bima does his homework and plays football with his friends.",
  readingQuestions: [
    {
      type: "mcq",
      question: "What grade is Bima in?",
      options: ["Grade four", "Grade five", "Grade six"],
      answer: "Grade five",
      explanation: "Bima adalah murid kelas lima.",
    },
    {
      type: "mcq",
      question: "What is Bima's favourite subject?",
      options: ["English", "Maths", "Art"],
      answer: "Maths",
      explanation: "Mata pelajaran kesukaan Bima adalah matematika.",
    },
    {
      type: "truefalse",
      question: "Bima has a red bag.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Salah. Tas Bima berwarna biru.",
    },
  ],
  listeningText:
    "Hello! I am Sinta. This is my classroom. That is our teacher, Miss Ani. These are my books and those are my friends. I love English lessons!",
  listeningQuestions: [
    {
      type: "mcq",
      question: "Who is Miss Ani?",
      options: ["A student", "The teacher", "Sinta's friend"],
      answer: "The teacher",
      explanation: "Bu Ani adalah guru mereka.",
    },
    {
      type: "truefalse",
      question: "Sinta loves English lessons.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Benar. Sinta suka pelajaran Bahasa Inggris.",
    },
    {
      type: "mcq",
      question: "What does Sinta show with \"these\"?",
      options: ["Her books", "Her friends", "Her classroom"],
      answer: "Her books",
      explanation: "Sinta bilang \"These are my books.\"",
    },
  ],
  quiz: [
    {
      type: "mcq",
      question: "What is \"penghapus\" in English?",
      options: ["Ruler", "Eraser", "Notebook"],
      answer: "Eraser",
      explanation: "Penghapus dalam Bahasa Inggris adalah eraser.",
    },
    {
      type: "mcq",
      question: "___ is the board. (jauh, satu)",
      options: ["These", "That", "Those"],
      answer: "That",
      explanation: "Benda jauh dan satu memakai That is.",
    },
    {
      type: "mcq",
      question: "The teacher says: \"___ your book.\"",
      options: ["Open", "Opens", "Opening"],
      answer: "Open",
      explanation: "Perintah memakai kata kerja bentuk dasar: Open your book.",
    },
    {
      type: "truefalse",
      question: "\"These are my book\" is correct.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Salah. These untuk banyak: These are my books.",
    },
    {
      type: "truefalse",
      question: "\"Don't talk, please\" is correct.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Benar. Don't langsung diikuti kata kerja.",
    },
    {
      type: "fill",
      question: "I do my ___ after school.",
      answer: "homework",
      explanation: "PR dalam Bahasa Inggris adalah homework.",
    },
    {
      type: "fill",
      question: "Our ___ writes on the board.",
      answer: "teacher",
      explanation: "Guru menulis di papan tulis: teacher.",
    },
    {
      type: "arrange",
      question: "Arrange the words: favourite / my / subject / is / English",
      answer: "My favourite subject is English",
      explanation: "Urutan yang benar: My favourite subject is English.",
    },
  ],
};
