import type { KidsChapter } from "../../lib/types";

export const kidsChapter: KidsChapter = {
  chapterId: "a1-04",
  titleKid: "Ini Aku! Kenalkan Dirimu",
  intro:
    "Halo! Di bab ini kamu belajar bercerita tentang dirimu dalam Bahasa Inggris: namamu, umurmu, kelasmu, kotamu, dan hobimu. Ingat ya, alamat rumah lengkap dan nomor telepon hanya untuk keluarga dan guru, jangan dibagikan ke orang asing.",
  objectives: [
    "Menyebutkan nama, umur, dan kelasmu dalam Bahasa Inggris.",
    "Menyebutkan kota tempat tinggal dan hobimu.",
    "Mengisi formulir sederhana, misalnya formulir klub sekolah.",
  ],
  theory: [
    {
      heading: "Bertanya dan Menjawab Tentang Diri",
      content:
        "Guru atau teman baru mungkin bertanya tentang dirimu. 'What is your name?' artinya siapa namamu. 'How old are you?' artinya berapa umurmu. 'What class are you in?' artinya kamu kelas berapa. Jawab dengan percaya diri!",
      formula: "What is your name? → My name is … · How old are you? → I am … years old. · What class are you in? → I am in class …",
      bullets: [
        "My name is Nadia. (Namaku Nadia.)",
        "I am eleven years old. (Umurku sebelas tahun.)",
        "I am in class five. (Aku kelas lima.)",
      ],
    },
    {
      heading: "Kota, Negara, dan Bahasa",
      content:
        "Kamu bisa bilang kota tempat tinggalmu: 'I live in Denpasar.' Negaramu: 'I am from Indonesia' atau 'I am Indonesian.' Bahasa yang kamu pakai: 'I speak Indonesian and English.'",
      formula: "I live in + kota · I am from + negara · I speak + bahasa",
      bullets: [
        "I live in Denpasar. (Aku tinggal di Denpasar.)",
        "I am Indonesian. (Aku orang Indonesia.)",
        "I speak Indonesian and a little English. (Aku bisa Bahasa Indonesia dan sedikit Bahasa Inggris.)",
      ],
    },
    {
      heading: "Hobi dan Formulir Klub Sekolah",
      content:
        "Hobi membuat perkenalanmu makin seru: 'My hobby is drawing' artinya hobiku menggambar. Saat ikut klub sekolah, kamu mengisi formulir sederhana: nama, umur, kelas, dan hobi. Tulis dengan rapi ya. Ingat, jangan menulis nomor telepon atau alamat rumah lengkap untuk orang yang tidak kamu kenal.",
      formula: "My hobby is + hobi · Name: … · Age: … · Class: … · Hobby: …",
      bullets: [
        "My hobby is playing football. (Hobiku bermain sepak bola.)",
        "My hobby is reading books. (Hobiku membaca buku.)",
        "Formulir klub: Name, Age, Class, Hobby.",
      ],
    },
  ],
  commonMistakes: [
    {
      wrong: "I am eleven year old.",
      correct: "I am eleven years old.",
      note: "Untuk umur lebih dari satu tahun, pakai years dengan huruf s: eleven years old.",
    },
    {
      wrong: "I live at Denpasar.",
      correct: "I live in Denpasar.",
      note: "Untuk kota, pakai kata in: I live in Denpasar.",
    },
  ],
  vocabulary: [
    { word: "name", translation: "nama", emoji: "🏷️", example: "My name is Raka.", exampleTranslation: "Namaku Raka." },
    { word: "age", translation: "umur", emoji: "🎂", example: "What is your age?", exampleTranslation: "Berapa umurmu?" },
    { word: "class", translation: "kelas", emoji: "🎒", example: "I am in class five.", exampleTranslation: "Aku kelas lima." },
    { word: "student", translation: "murid", emoji: "🧑‍🎓", example: "I am a student.", exampleTranslation: "Aku seorang murid." },
    { word: "school", translation: "sekolah", emoji: "🏫", example: "My school is near my house.", exampleTranslation: "Sekolahku dekat rumahku." },
    { word: "hobby", translation: "hobi", emoji: "🎨", example: "My hobby is drawing.", exampleTranslation: "Hobiku menggambar." },
    { word: "live", translation: "tinggal", emoji: "🏠", example: "I live in Denpasar.", exampleTranslation: "Aku tinggal di Denpasar." },
    { word: "country", translation: "negara", emoji: "🌏", example: "Indonesia is my country.", exampleTranslation: "Indonesia adalah negaraku." },
    { word: "Indonesian", translation: "orang / bahasa Indonesia", emoji: "🇮🇩", example: "I am Indonesian.", exampleTranslation: "Aku orang Indonesia." },
    { word: "speak", translation: "berbicara (bahasa)", emoji: "💬", example: "I speak Indonesian and English.", exampleTranslation: "Aku berbicara Bahasa Indonesia dan Bahasa Inggris." },
    { word: "teacher", translation: "guru", emoji: "👩‍🏫", example: "Miss Ani is my teacher.", exampleTranslation: "Bu Ani adalah guruku." },
    { word: "address", translation: "alamat", emoji: "📍", example: "My school address is on Melati Street.", exampleTranslation: "Alamat sekolahku di Jalan Melati." },
  ],
  examples: [
    { en: "My name is Nadia.", id: "Namaku Nadia." },
    { en: "I am eleven years old.", id: "Umurku sebelas tahun." },
    { en: "I am in class five.", id: "Aku kelas lima." },
    { en: "I live in Denpasar.", id: "Aku tinggal di Denpasar." },
    { en: "I am from Indonesia.", id: "Aku berasal dari Indonesia." },
    { en: "My hobby is playing football.", id: "Hobiku bermain sepak bola." },
    { en: "I speak Indonesian and English.", id: "Aku berbicara Bahasa Indonesia dan Bahasa Inggris." },
    { en: "How old are you?", id: "Berapa umurmu?" },
  ],
  dialogueTitle: "Daftar Klub Menggambar",
  dialogue: [
    { speaker: "Teacher", text: "Hello! What is your name?", translation: "Halo! Siapa namamu?" },
    { speaker: "Putri", text: "My name is Putri, Miss.", translation: "Namaku Putri, Bu Guru." },
    { speaker: "Teacher", text: "How old are you, Putri?", translation: "Berapa umurmu, Putri?" },
    { speaker: "Putri", text: "I am ten years old. I am in class four.", translation: "Umurku sepuluh tahun. Aku kelas empat." },
    { speaker: "Teacher", text: "What is your hobby?", translation: "Apa hobimu?" },
    { speaker: "Putri", text: "My hobby is drawing. I draw cats and flowers.", translation: "Hobiku menggambar. Aku menggambar kucing dan bunga." },
    { speaker: "Teacher", text: "Great! Welcome to the drawing club, Putri.", translation: "Hebat! Selamat datang di klub menggambar, Putri." },
    { speaker: "Putri", text: "Thank you, Miss!", translation: "Terima kasih, Bu Guru!" },
  ],
  practice: [
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "How old are you?",
      options: ["I am in class five.", "I am eleven years old.", "I live in Denpasar."],
      answer: "I am eleven years old.",
      explanation: "How old are you? menanyakan umur, jawab dengan I am ... years old.",
    },
    {
      type: "fill",
      instruction: "Isi kata yang hilang.",
      question: "I live ___ Denpasar.",
      answer: "in",
      explanation: "Untuk kota pakai in: I live in Denpasar.",
    },
    {
      type: "mcq",
      instruction: "Pilih pertanyaan yang tepat.",
      question: "___? I am in class six.",
      options: ["What is your hobby?", "What class are you in?", "Where do you live?"],
      answer: "What class are you in?",
      explanation: "Jawaban I am in class six cocok untuk pertanyaan What class are you in?",
    },
    {
      type: "arrange",
      instruction: "Susun kata menjadi kalimat yang benar.",
      question: "hobby / My / is / reading",
      answer: "My hobby is reading",
      explanation: "Urutan yang benar: My hobby is reading (hobiku membaca).",
    },
    {
      type: "fill",
      instruction: "Isi kata yang hilang.",
      question: "I am ___ Indonesia. I am Indonesian.",
      answer: "from",
      explanation: "I am from Indonesia artinya aku berasal dari Indonesia.",
    },
  ],
  summary: [
    "Nama: My name is ... Umur: I am ... years old.",
    "Kelas: I am in class ... Kota: I live in ...",
    "Negara dan bahasa: I am Indonesian. I speak Indonesian and English.",
    "Hobi: My hobby is ... Ingat, jangan bagikan alamat lengkap dan nomor telepon ke orang asing.",
  ],
  writingTask:
    "Buat kartu perkenalan dirimu dalam Bahasa Inggris. Tulis: Name, Age, Class, City, Hobby. Contoh: Name: Bima. Age: 11. Class: five. City: Denpasar. Hobby: football.",
  readingPassage:
    "Hello, my name is Dika. I am twelve years old and I am in class six. I live in Denpasar, Indonesia. My hobby is playing football with my friends. I also have a small cat named Momo. I speak Indonesian and a little English. Nice to meet you!",
  readingQuestions: [
    {
      type: "mcq",
      question: "How old is Dika?",
      options: ["Ten", "Eleven", "Twelve"],
      answer: "Twelve",
      explanation: "Dika berumur dua belas tahun (twelve).",
    },
    {
      type: "mcq",
      question: "What is Dika's hobby?",
      options: ["Drawing", "Playing football", "Reading books"],
      answer: "Playing football",
      explanation: "Hobi Dika adalah bermain sepak bola.",
    },
    {
      type: "truefalse",
      question: "Dika lives in Jakarta.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Salah. Dika tinggal di Denpasar.",
    },
  ],
  listeningText:
    "Hi! I am Sinta. I am ten years old. I am in class four. I live in Denpasar. My hobby is singing.",
  listeningQuestions: [
    {
      type: "mcq",
      question: "What class is Sinta in?",
      options: ["Class four", "Class five", "Class six"],
      answer: "Class four",
      explanation: "Sinta kelas empat (class four).",
    },
    {
      type: "mcq",
      question: "What is Sinta's hobby?",
      options: ["Dancing", "Singing", "Drawing"],
      answer: "Singing",
      explanation: "Hobi Sinta adalah menyanyi (singing).",
    },
    {
      type: "truefalse",
      question: "Sinta is ten years old.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Benar. Sinta berumur sepuluh tahun.",
    },
  ],
  quiz: [
    {
      type: "mcq",
      question: "What is your name?",
      options: ["I am eleven.", "My name is Raka.", "I live in Denpasar."],
      answer: "My name is Raka.",
      explanation: "Pertanyaan nama dijawab My name is ...",
    },
    {
      type: "fill",
      question: "I am ten ___ old.",
      answer: "years",
      explanation: "Pola umur: I am ten years old.",
    },
    {
      type: "truefalse",
      question: "'I live in Denpasar' tells your city.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Benar. Kalimat itu menyebutkan kota tempat tinggalmu.",
    },
    {
      type: "arrange",
      question: "Arrange the words: in / I / class / am / five",
      answer: "I am in class five",
      explanation: "Urutan yang benar: I am in class five.",
    },
    {
      type: "mcq",
      question: "Which sentence is about a hobby?",
      options: ["My hobby is drawing.", "I am in class four.", "I live in Denpasar."],
      answer: "My hobby is drawing.",
      explanation: "My hobby is drawing bercerita tentang hobi menggambar.",
    },
    {
      type: "fill",
      question: "I ___ Indonesian and English.",
      answer: "speak",
      explanation: "Speak artinya berbicara bahasa: I speak Indonesian and English.",
    },
    {
      type: "truefalse",
      question: "We can share our home address with strangers.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Salah. Alamat rumah lengkap tidak boleh dibagikan ke orang asing.",
    },
    {
      type: "mcq",
      question: "How do you ask about age?",
      options: ["What is your name?", "How old are you?", "What is your hobby?"],
      answer: "How old are you?",
      explanation: "Untuk menanyakan umur: How old are you?",
    },
  ],
};
