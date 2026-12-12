import type { KidsChapter } from "../../lib/types";

/** A1-08 versi anak · Kebiasaan Setiap Hari. */
export const kidsChapter: KidsChapter = {
  chapterId: "a1-08",
  titleKid: "Kebiasaan Setiap Hari",
  intro:
    "Halo, teman pintar! Kamu punya kebiasaan seru, kan? Misalnya belajar, bermain bola, atau membaca buku. Di bab ini kamu belajar menceritakan kebiasaanmu dan kebiasaan temanmu. Ada satu aturan ajaib: huruf s!",
  objectives: [
    "Menceritakan kebiasaan dengan kalimat sederhana.",
    "Menambah huruf -s atau -es untuk he, she, dan it.",
    "Membuat kalimat tidak dan pertanyaan dengan do dan does.",
  ],
  theory: [
    {
      heading: "Kalimat Kebiasaan dan Huruf S Ajaib",
      content:
        "Untuk kebiasaan, pakai kata kerja biasa. Jika subjeknya I, you, we, atau they, kata kerjanya tetap. Jika subjeknya he, she, atau it, tambahkan huruf -s di akhir kata kerja. Itu aturan ajaibnya!",
      formula: "I / you / we / they + kata kerja · He / she / it + kata kerja + -s",
      bullets: [
        "I play football. / Raka plays football.",
        "They read books. / Sinta reads a book.",
        "We eat lunch at school. / Nadia eats lunch at school.",
      ],
    },
    {
      heading: "Akhiran -es dan -ies",
      content:
        "Kata kerja berakhiran -ch, -sh, atau -o ditambah -es, misalnya watch menjadi watches dan go menjadi goes. Kata kerja berakhiran huruf mati + y berubah menjadi -ies, misalnya study menjadi studies. Tetapi play tetap plays.",
      formula: "watch → watches · go → goes · study → studies · play → plays",
      bullets: [
        "Dika watches TV in the evening.",
        "Putri goes to school by bicycle.",
        "Bima studies English every day.",
      ],
    },
    {
      heading: "Kalimat Tidak dan Pertanyaan",
      content:
        "Untuk kalimat tidak, pakai don't atau doesn't. Untuk pertanyaan, pakai Do atau Does di depan. Setelah does atau doesn't, kata kerja kembali biasa tanpa huruf s.",
      formula: "I / you / we / they + don't · He / she / it + doesn't · Do / Does + subjek + kata kerja?",
      bullets: [
        "I don't like spicy food. (Aku tidak suka makanan pedas.)",
        "She doesn't watch TV at night.",
        "Do you like football? — Yes, I do.",
        "Does Raka play chess? — No, he doesn't.",
      ],
    },
  ],
  commonMistakes: [
    {
      wrong: "Sinta play badminton every Sunday.",
      correct: "Sinta plays badminton every Sunday.",
      note: "Subjek satu orang perempuan seperti she atau Sinta: kata kerja ditambah -s.",
    },
    {
      wrong: "He doesn't likes milk.",
      correct: "He doesn't like milk.",
      note: "Setelah doesn't, kata kerja tanpa huruf s: doesn't like.",
    },
  ],
  vocabulary: [
    { word: "wake up", translation: "bangun tidur", emoji: "⏰", example: "She wakes up at six o'clock.", exampleTranslation: "Dia bangun tidur jam enam." },
    { word: "study", translation: "belajar", emoji: "📚", example: "He studies English every day.", exampleTranslation: "Dia belajar Bahasa Inggris setiap hari." },
    { word: "eat", translation: "makan", emoji: "🍚", example: "We eat rice and vegetables.", exampleTranslation: "Kami makan nasi dan sayur." },
    { word: "drink", translation: "minum", emoji: "🥛", example: "She drinks milk every morning.", exampleTranslation: "Dia minum susu setiap pagi." },
    { word: "like", translation: "suka", emoji: "❤️", example: "I like football and drawing.", exampleTranslation: "Aku suka sepak bola dan menggambar." },
    { word: "go", translation: "pergi", emoji: "🚶", example: "He goes to school by bicycle.", exampleTranslation: "Dia pergi ke sekolah naik sepeda." },
    { word: "watch", translation: "menonton", emoji: "📺", example: "My mother watches TV in the evening.", exampleTranslation: "Ibuku menonton TV di petang hari." },
    { word: "read", translation: "membaca", emoji: "📖", example: "She reads a story book every night.", exampleTranslation: "Dia membaca buku cerita setiap malam." },
    { word: "play", translation: "bermain", emoji: "⚽", example: "They play football on Sunday.", exampleTranslation: "Mereka bermain sepak bola hari Minggu." },
    { word: "live", translation: "tinggal", emoji: "🏠", example: "We live near our school.", exampleTranslation: "Kami tinggal dekat sekolah kami." },
    { word: "speak", translation: "berbicara", emoji: "🗣️", example: "He speaks Indonesian and English.", exampleTranslation: "Dia berbicara Bahasa Indonesia dan Bahasa Inggris." },
    { word: "every day", translation: "setiap hari", emoji: "📅", example: "I brush my teeth every day.", exampleTranslation: "Aku menggosok gigiku setiap hari." },
  ],
  examples: [
    { en: "I study English every day.", id: "Aku belajar Bahasa Inggris setiap hari." },
    { en: "Raka plays football with his friends.", id: "Raka bermain sepak bola dengan teman-temannya." },
    { en: "Sinta reads a book before bed.", id: "Sinta membaca buku sebelum tidur." },
    { en: "They go to school by bus.", id: "Mereka pergi ke sekolah naik bus." },
    { en: "My cat drinks milk every morning.", id: "Kucingku minum susu setiap pagi." },
    { en: "We always eat breakfast at home.", id: "Kami selalu sarapan di rumah." },
    { en: "Dika doesn't like spicy food.", id: "Dika tidak suka makanan pedas." },
    { en: "Do you like drawing? Yes, I do.", id: "Apakah kamu suka menggambar? Ya, aku suka." },
  ],
  dialogueTitle: "Kebiasaan Bima dan Putri",
  dialogue: [
    { speaker: "Putri", text: "Bima, what do you do every day?", translation: "Bima, apa yang kamu lakukan setiap hari?" },
    { speaker: "Bima", text: "I wake up at six and I study in the evening.", translation: "Aku bangun jam enam dan belajar di petang hari." },
    { speaker: "Putri", text: "Do you play football every day?", translation: "Apakah kamu bermain sepak bola setiap hari?" },
    { speaker: "Bima", text: "No, I don't. I play football on Sunday.", translation: "Tidak. Aku bermain sepak bola hari Minggu." },
    { speaker: "Putri", text: "I read a story book every night.", translation: "Aku membaca buku cerita setiap malam." },
    { speaker: "Bima", text: "Does your sister read books too?", translation: "Apakah adikmu juga membaca buku?" },
    { speaker: "Putri", text: "Yes, she does. She loves animal stories.", translation: "Ya. Dia suka cerita hewan." },
    { speaker: "Bima", text: "Great! Reading is fun.", translation: "Hebat! Membaca itu menyenangkan." },
  ],
  practice: [
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "Nadia ____ English every day.",
      options: ["study", "studies", "studys"],
      answer: "studies",
      explanation: "Study berakhiran huruf mati + y, jadi berubah menjadi studies.",
    },
    {
      type: "fill",
      instruction: "Isi titik-titik dengan kata kerja yang benar.",
      question: "Raka ____ football on Sunday. (play)",
      answer: "plays",
      explanation: "Subjeknya satu anak laki-laki, jadi play ditambah s: plays.",
    },
    {
      type: "arrange",
      instruction: "Susun kata-kata ini menjadi kalimat yang benar.",
      question: "likes / She / milk / chocolate",
      answer: "She likes chocolate milk",
      explanation: "Urutan yang benar: She likes chocolate milk.",
    },
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "____ you like drawing?",
      options: ["Does", "Do", "Is"],
      answer: "Do",
      explanation: "Subjek you memakai Do: Do you like drawing?",
    },
    {
      type: "fill",
      instruction: "Isi titik-titik dengan don't atau doesn't.",
      question: "He ____ watch TV at night.",
      answer: "doesn't",
      explanation: "Subjek he memakai doesn't, dan kata kerja watch tanpa s.",
    },
  ],
  summary: [
    "Kebiasaan memakai kata kerja biasa: I play, they read.",
    "Untuk he, she, it, tambahkan -s: he plays, she reads.",
    "Watch menjadi watches, go menjadi goes, study menjadi studies.",
    "Kalimat tidak memakai don't/doesn't. Pertanyaan memakai Do/Does.",
  ],
  writingTask:
    "Tulis 4 kalimat kebiasaanmu dan sahabatmu. Contoh: I wake up at six. I like drawing. Sinta reads books every night. She plays badminton on Sunday.",
  readingPassage:
    "Raka and Sinta are best friends. Raka wakes up at half past five every day. He goes to school by bicycle. Sinta walks to school with her little sister. Raka likes football and he plays every Sunday. Sinta likes drawing and she draws cute animals. They study together in the afternoon and always help each other.",
  readingQuestions: [
    {
      type: "mcq",
      question: "How does Raka go to school?",
      options: ["By bus", "By bicycle", "On foot"],
      answer: "By bicycle",
      explanation: "Teks berkata: He goes to school by bicycle.",
    },
    {
      type: "truefalse",
      question: "Sinta walks to school alone.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Sinta berjalan bersama adiknya: with her little sister.",
    },
    {
      type: "mcq",
      question: "What does Sinta like?",
      options: ["Football", "Drawing cute animals", "Watching TV"],
      answer: "Drawing cute animals",
      explanation: "Teks berkata: Sinta likes drawing and she draws cute animals.",
    },
  ],
  listeningText:
    "Hello, I am Dika. I usually wake up at six o'clock. I eat breakfast and drink milk. I go to school with my cousin. My cousin Nadia speaks English very well. She studies every evening. We play chess on Saturday. I like my days!",
  listeningQuestions: [
    {
      type: "mcq",
      question: "What does Dika drink in the morning?",
      options: ["Tea", "Milk", "Juice"],
      answer: "Milk",
      explanation: "Audio berkata: I eat breakfast and drink milk.",
    },
    {
      type: "truefalse",
      question: "Nadia studies every morning.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Nadia belajar setiap petang: She studies every evening.",
    },
    {
      type: "mcq",
      question: "When do Dika and Nadia play chess?",
      options: ["On Sunday", "Every day", "On Saturday"],
      answer: "On Saturday",
      explanation: "Audio berkata: We play chess on Saturday.",
    },
  ],
  quiz: [
    {
      type: "mcq",
      question: "She ____ to school by bus.",
      options: ["go", "goes", "going"],
      answer: "goes",
      explanation: "Go berakhiran -o, jadi untuk she menjadi goes.",
    },
    {
      type: "truefalse",
      question: "'They plays football' is correct.",
      options: ["True", "False"],
      answer: "False",
      explanation: "They memakai kata kerja biasa: They play football.",
    },
    {
      type: "fill",
      question: "My cat ____ milk every morning. (drink)",
      answer: "drinks",
      explanation: "Kucingku adalah it, jadi drink ditambah s: drinks.",
    },
    {
      type: "arrange",
      question: "Arrange the words: reads / He / book / a / night / every",
      answer: "He reads a book every night",
      explanation: "Urutan yang benar: He reads a book every night.",
    },
    {
      type: "mcq",
      question: "____ she like cats?",
      options: ["Do", "Does", "Are"],
      answer: "Does",
      explanation: "Subjek she memakai Does: Does she like cats?",
    },
    {
      type: "fill",
      question: "I ____ like spicy food. (tidak)",
      answer: "don't",
      explanation: "Subjek I memakai don't untuk kalimat tidak.",
    },
    {
      type: "truefalse",
      question: "'He doesn't watches TV' is correct.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Setelah doesn't, kata kerja tanpa s: He doesn't watch TV.",
    },
    {
      type: "arrange",
      question: "Arrange the words: studies / Nadia / English / day / every",
      answer: "Nadia studies English every day",
      explanation: "Urutan yang benar: Nadia studies English every day.",
    },
  ],
};
