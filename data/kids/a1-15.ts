import type { KidsChapter } from "../../lib/types";

/** A1-15 versi anak · Shopping — jajan di kantin dan warung dengan uang saku, tanya harga. */
export const kidsChapter: KidsChapter = {
  chapterId: "a1-15",
  titleKid: "Jajan Seru di Kantin Sekolah",
  intro:
    "Halo, teman hebat! Hari ini kita belajar jajan dengan Bahasa Inggris. Kamu akan belajar bertanya harga di kantin dan warung, menyebut uang saku, dan membeli jajan kesukaanmu dengan sopan. Siap? Ayo mulai!",
  objectives: [
    "Bertanya harga jajan dengan \"How much is it?\".",
    "Menyebutkan harga sederhana, misalnya five thousand rupiah.",
    "Membeli jajan dengan sopan memakai \"I'd like..., please.\"",
  ],
  theory: [
    {
      heading: "Bertanya Harga: How Much Is It?",
      content:
        "Kalau kamu mau tahu harga satu benda, tanya: \"How much is it?\" Kalau bendanya banyak, tanya: \"How much are they?\" Jawabannya misalnya: \"It is five thousand rupiah.\" Artinya harganya lima ribu rupiah.",
      formula: "How much is it? — It is five thousand rupiah. · How much are they? — They are ten thousand rupiah.",
      bullets: [
        "Satu benda: How much is this pencil?",
        "Banyak benda: How much are these pencils?",
        "Jawaban: It is two thousand rupiah.",
      ],
    },
    {
      heading: "Uang dan Angka Ribuan",
      content:
        "Uang dalam Bahasa Inggris adalah money, dan harga adalah price. Seribu adalah one thousand, lima ribu adalah five thousand, dan sepuluh ribu adalah ten thousand. Ingat, thousand tidak ditambah -s. Jadi bukan \"five thousands\", ya!",
      formula: "1.000 = one thousand · 5.000 = five thousand · 10.000 = ten thousand",
      bullets: [
        "Cheap artinya murah, expensive artinya mahal.",
        "This snack is cheap. (Jajan ini murah.)",
        "That bag is expensive. (Tas itu mahal.)",
      ],
    },
    {
      heading: "Membeli dengan Sopan di Kantin",
      content:
        "Saat membeli jajan, bilang dengan sopan: \"I'd like some bread, please.\" Setelah membayar, jangan lupa bilang thank you. Kalau ada uang kembali, itu namanya change (kembalian).",
      formula: "I'd like this bread, please. · Here you are. · Thank you! · Here is your change.",
      bullets: [
        "I'd like some juice, please. (Aku mau jus, tolong.)",
        "Can I have a pencil, please? (Bolehkah aku beli pensil?)",
        "Here is your change. (Ini kembalianmu.)",
      ],
    },
  ],
  commonMistakes: [
    {
      wrong: "How much is they?",
      correct: "How much are they?",
      note: "They itu banyak, jadi pakai are, bukan is.",
    },
    {
      wrong: "It is five thousands rupiah.",
      correct: "It is five thousand rupiah.",
      note: "Thousand tidak ditambah -s setelah angka: five thousand.",
    },
  ],
  vocabulary: [
    { word: "shop", translation: "toko / warung", emoji: "🏪", example: "There is a small shop near our school.", exampleTranslation: "Ada warung kecil di dekat sekolah kami." },
    { word: "price", translation: "harga", emoji: "🏷️", example: "What is the price of this bread?", exampleTranslation: "Berapa harga roti ini?" },
    { word: "money", translation: "uang", emoji: "💵", example: "I keep my money in my bag.", exampleTranslation: "Aku menyimpan uangku di dalam tas." },
    { word: "cheap", translation: "murah", emoji: "🪙", example: "This pencil is cheap.", exampleTranslation: "Pensil ini murah." },
    { word: "expensive", translation: "mahal", emoji: "💎", example: "That bag is expensive.", exampleTranslation: "Tas itu mahal." },
    { word: "buy", translation: "membeli", emoji: "🛍️", example: "I want to buy some bread.", exampleTranslation: "Aku ingin membeli roti." },
    { word: "sell", translation: "menjual", emoji: "🧺", example: "The canteen sells juice and snacks.", exampleTranslation: "Kantin menjual jus dan jajan." },
    { word: "pay", translation: "membayar", emoji: "💳", example: "I pay five thousand rupiah for the juice.", exampleTranslation: "Aku membayar lima ribu rupiah untuk jus itu." },
    { word: "change", translation: "kembalian", emoji: "🔁", example: "Here is your change.", exampleTranslation: "Ini kembalianmu." },
    { word: "bag", translation: "tas", emoji: "🎒", example: "How much is this bag?", exampleTranslation: "Berapa harga tas ini?" },
    { word: "shoes", translation: "sepatu", emoji: "👟", example: "My new shoes are black and white.", exampleTranslation: "Sepatu baruku berwarna hitam dan putih." },
    { word: "shirt", translation: "kemeja / baju", emoji: "👕", example: "I wear a white shirt to school.", exampleTranslation: "Aku memakai baju putih ke sekolah." },
  ],
  examples: [
    { en: "How much is this bread?", id: "Berapa harga roti ini?" },
    { en: "It is five thousand rupiah.", id: "Harganya lima ribu rupiah." },
    { en: "How much are these pencils?", id: "Berapa harga pensil-pensil ini?" },
    { en: "They are six thousand rupiah.", id: "Harganya enam ribu rupiah." },
    { en: "I'd like some juice, please.", id: "Aku mau jus, tolong." },
    { en: "This snack is cheap and delicious.", id: "Jajan ini murah dan enak." },
    { en: "That bag is too expensive for me.", id: "Tas itu terlalu mahal untukku." },
    { en: "Here is your change. Thank you!", id: "Ini kembalianmu. Terima kasih!" },
  ],
  dialogueTitle: "Jajan di Kantin Bersama Sinta",
  dialogue: [
    { speaker: "Sinta", text: "Hi, Raka! Let's buy some snacks.", translation: "Hai, Raka! Ayo beli jajan." },
    { speaker: "Raka", text: "Good idea! How much is this bread?", translation: "Ide bagus! Berapa harga roti ini?" },
    { speaker: "Seller", text: "It is five thousand rupiah.", translation: "Harganya lima ribu rupiah." },
    { speaker: "Raka", text: "I'd like one bread, please. Here you are.", translation: "Aku mau satu roti, tolong. Ini uangnya." },
    { speaker: "Seller", text: "Thank you. Here is your change.", translation: "Terima kasih. Ini kembalianmu." },
    { speaker: "Sinta", text: "How much is the orange juice?", translation: "Berapa harga jus jeruknya?" },
    { speaker: "Seller", text: "It is seven thousand rupiah.", translation: "Harganya tujuh ribu rupiah." },
    { speaker: "Sinta", text: "I'd like one juice, please.", translation: "Aku mau satu jus, tolong." },
  ],
  practice: [
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "How much ___ this pencil?",
      options: ["is", "are", "am"],
      answer: "is",
      explanation: "Satu pensil memakai is: How much is this pencil?",
    },
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "How much ___ these shoes?",
      options: ["is", "are", "do"],
      answer: "are",
      explanation: "Sepatu itu banyak, jadi pakai are.",
    },
    {
      type: "fill",
      instruction: "Isi bagian kosong dengan kata yang tepat.",
      question: "It is ten ___ rupiah.",
      answer: "thousand",
      explanation: "Sepuluh ribu adalah ten thousand, tanpa -s.",
    },
    {
      type: "fill",
      instruction: "Isi bagian kosong dengan kata yang tepat.",
      question: "This snack is ___. It is only two thousand rupiah.",
      answer: "cheap",
      explanation: "Harganya hanya dua ribu, jadi murah: cheap.",
    },
    {
      type: "arrange",
      instruction: "Susun kata-kata ini menjadi kalimat yang benar.",
      question: "much / how / is / bag / this",
      answer: "How much is this bag",
      explanation: "Urutan yang benar: How much is this bag?",
    },
  ],
  summary: [
    "How much is it? untuk bertanya harga satu benda.",
    "How much are they? untuk bertanya harga benda yang banyak.",
    "Five thousand rupiah artinya lima ribu rupiah; thousand tanpa -s.",
    "Membeli dengan sopan: I'd like..., please. Jangan lupa thank you!",
  ],
  writingTask:
    "Tulis 4 kalimat tentang jajan di kantin. Contoh: I buy bread at the canteen. It is five thousand rupiah. The juice is cheap. I pay with my money.",
  readingPassage:
    "Every day, Nadia brings ten thousand rupiah to school. At break time, she goes to the canteen with Putri. Nadia buys bread for five thousand rupiah and juice for three thousand rupiah. The bread is cheap and delicious. She saves two thousand rupiah in her bag. Nadia is a smart girl.",
  readingQuestions: [
    {
      type: "mcq",
      question: "How much money does Nadia bring to school?",
      options: ["Five thousand rupiah", "Ten thousand rupiah", "Three thousand rupiah"],
      answer: "Ten thousand rupiah",
      explanation: "Nadia membawa uang sepuluh ribu rupiah ke sekolah.",
    },
    {
      type: "mcq",
      question: "What does Nadia buy at the canteen?",
      options: ["Bread and juice", "A bag and shoes", "Pencils and books"],
      answer: "Bread and juice",
      explanation: "Nadia membeli roti dan jus di kantin.",
    },
    {
      type: "truefalse",
      question: "Nadia saves two thousand rupiah.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Benar. Nadia menabung dua ribu rupiah di tasnya.",
    },
  ],
  listeningText:
    "Hello! I am Bima. I have ten thousand rupiah. I want to buy a pencil and some bread. The pencil is two thousand rupiah and the bread is five thousand rupiah. I am happy!",
  listeningQuestions: [
    {
      type: "mcq",
      question: "How much money does Bima have?",
      options: ["Two thousand rupiah", "Five thousand rupiah", "Ten thousand rupiah"],
      answer: "Ten thousand rupiah",
      explanation: "Bima punya uang sepuluh ribu rupiah.",
    },
    {
      type: "mcq",
      question: "How much is the bread?",
      options: ["Two thousand rupiah", "Five thousand rupiah", "Ten thousand rupiah"],
      answer: "Five thousand rupiah",
      explanation: "Harga rotinya lima ribu rupiah.",
    },
    {
      type: "truefalse",
      question: "Bima wants to buy a bag.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Salah. Bima ingin membeli pensil dan roti.",
    },
  ],
  quiz: [
    {
      type: "mcq",
      question: "What is \"harga\" in English?",
      options: ["Money", "Price", "Change"],
      answer: "Price",
      explanation: "Harga dalam Bahasa Inggris adalah price.",
    },
    {
      type: "mcq",
      question: "How much ___ it?",
      options: ["are", "is", "do"],
      answer: "is",
      explanation: "Satu benda memakai is: How much is it?",
    },
    {
      type: "mcq",
      question: "This bag is very ___. I don't have enough money.",
      options: ["cheap", "expensive", "delicious"],
      answer: "expensive",
      explanation: "Uangnya tidak cukup, berarti tasnya mahal: expensive.",
    },
    {
      type: "truefalse",
      question: "\"It is five thousand rupiah\" is correct.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Benar. Thousand tidak ditambah -s.",
    },
    {
      type: "truefalse",
      question: "\"How many is it?\" is correct for asking a price.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Salah. Untuk harga pakai How much, bukan How many.",
    },
    {
      type: "fill",
      question: "I'd ___ some juice, please.",
      answer: "like",
      explanation: "Meminta dengan sopan: I'd like some juice, please.",
    },
    {
      type: "fill",
      question: "Here is your ___. Two thousand rupiah.",
      answer: "change",
      explanation: "Uang kembalian adalah change.",
    },
    {
      type: "arrange",
      question: "Arrange the words: is / it / five / thousand / rupiah",
      answer: "It is five thousand rupiah",
      explanation: "Urutan yang benar: It is five thousand rupiah.",
    },
  ],
};
