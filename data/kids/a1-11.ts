import type { KidsChapter } from "../../lib/types";

/** A1-11 versi anak · Food and Drinks — makanan kesukaan, suka/tidak suka, jajan di kantin. */
export const kidsChapter: KidsChapter = {
  chapterId: "a1-11",
  titleKid: "Makanan Kesukaanku yang Lezat",
  intro:
    "Halo, teman hebat! Hari ini kita belajar nama makanan dan minuman dalam Bahasa Inggris. Kamu juga akan belajar bilang makanan yang kamu suka dan yang tidak kamu suka. Seru, kan? Ayo mulai, kamu pasti bisa!",
  objectives: [
    "Menyebutkan nama makanan dan minuman kesukaan dalam Bahasa Inggris.",
    "Bilang suka dan tidak suka dengan \"I like...\" dan \"I don't like...\".",
    "Bertanya ke teman dengan \"Do you like...?\" dan menjawabnya.",
  ],
  theory: [
    {
      heading: "Nama Makanan dan Minuman",
      content:
        "Makanan dalam Bahasa Inggris adalah food, dan minuman adalah drinks. Ada makanan yang bisa dihitung, misalnya an apple (satu apel) dan two eggs (dua telur). Ada juga yang tidak bisa dihitung, misalnya rice (nasi) dan water (air). Untuk yang tidak bisa dihitung, pakai kata some, misalnya some rice dan some water.",
      formula: "an apple / two eggs · some rice / some water",
      bullets: [
        "Bisa dihitung: apple, egg, banana, cake.",
        "Tidak bisa dihitung: rice, bread, water, milk, juice.",
        "Pakai some untuk yang tidak bisa dihitung: I want some water.",
      ],
    },
    {
      heading: "Suka dan Tidak Suka: Like dan Don't Like",
      content:
        "Kalau kamu suka sesuatu, bilang \"I like...\". Kalau tidak suka, bilang \"I don't like...\". Untuk temanmu (he atau she), tambahkan huruf -s: She likes milk. He doesn't like fish.",
      formula: "I like rice. · I don't like fish. · She likes milk. · He doesn't like spicy food.",
      bullets: [
        "I like + makanan: I like bread.",
        "I don't like + makanan: I don't like spicy food.",
        "He/She + likes atau doesn't like: Sinta likes juice.",
      ],
    },
    {
      heading: "Bertanya ke Teman: Do You Like...?",
      content:
        "Mau tahu makanan kesukaan temanmu? Tanya saja: \"Do you like rice?\" Jawabannya pendek: \"Yes, I do.\" kalau suka, atau \"No, I don't.\" kalau tidak suka. Gampang sekali!",
      formula: "Do you like rice? — Yes, I do. / No, I don't.",
      bullets: [
        "Do you like + makanan? — Yes, I do. / No, I don't.",
        "What is your favourite food? — My favourite food is fried rice.",
        "Di kantin, bilang dengan sopan: I'd like some juice, please.",
      ],
    },
  ],
  commonMistakes: [
    {
      wrong: "I like eat rice.",
      correct: "I like rice. / I like eating rice.",
      note: "Setelah like, langsung sebut makanannya, atau pakai kata kerja + -ing: eating.",
    },
    {
      wrong: "She like milk.",
      correct: "She likes milk.",
      note: "Untuk he dan she, kata like ditambah -s menjadi likes.",
    },
  ],
  vocabulary: [
    { word: "rice", translation: "nasi", emoji: "🍚", example: "I like rice and chicken.", exampleTranslation: "Aku suka nasi dan ayam." },
    { word: "bread", translation: "roti", emoji: "🍞", example: "Sinta eats bread for breakfast.", exampleTranslation: "Sinta makan roti untuk sarapan." },
    { word: "chicken", translation: "ayam (daging ayam)", emoji: "🍗", example: "My favourite food is fried chicken.", exampleTranslation: "Makanan kesukaanku adalah ayam goreng." },
    { word: "fish", translation: "ikan", emoji: "🐟", example: "Dika doesn't like fish.", exampleTranslation: "Dika tidak suka ikan." },
    { word: "egg", translation: "telur", emoji: "🥚", example: "I eat an egg every morning.", exampleTranslation: "Aku makan sebutir telur setiap pagi." },
    { word: "fruit", translation: "buah", emoji: "🍎", example: "We eat fruit after lunch.", exampleTranslation: "Kami makan buah setelah makan siang." },
    { word: "vegetable", translation: "sayuran", emoji: "🥦", example: "Vegetables make you strong.", exampleTranslation: "Sayuran membuatmu kuat." },
    { word: "milk", translation: "susu", emoji: "🥛", example: "Raka drinks milk every day.", exampleTranslation: "Raka minum susu setiap hari." },
    { word: "water", translation: "air", emoji: "💧", example: "Can I have some water, please?", exampleTranslation: "Bolehkah aku minta air?" },
    { word: "juice", translation: "jus", emoji: "🧃", example: "Nadia likes orange juice.", exampleTranslation: "Nadia suka jus jeruk." },
    { word: "spicy", translation: "pedas", emoji: "🌶️", example: "This food is too spicy for me.", exampleTranslation: "Makanan ini terlalu pedas untukku." },
    { word: "delicious", translation: "lezat / enak", emoji: "😋", example: "Mum's soup is delicious.", exampleTranslation: "Sup buatan Ibu lezat." },
  ],
  examples: [
    { en: "I like fried rice.", id: "Aku suka nasi goreng." },
    { en: "I don't like spicy food.", id: "Aku tidak suka makanan pedas." },
    { en: "Do you like bananas?", id: "Apakah kamu suka pisang?" },
    { en: "Yes, I do. Bananas are delicious.", id: "Ya, aku suka. Pisang itu enak." },
    { en: "Sinta likes milk and bread.", id: "Sinta suka susu dan roti." },
    { en: "What is your favourite food?", id: "Apa makanan kesukaanmu?" },
    { en: "My favourite food is chicken soup.", id: "Makanan kesukaanku adalah sup ayam." },
    { en: "I'd like some juice, please.", id: "Aku mau jus, tolong." },
  ],
  dialogueTitle: "Jajan di Kantin Sekolah",
  dialogue: [
    { speaker: "Raka", text: "Hi, Sinta! Do you like fried rice?", translation: "Hai, Sinta! Apakah kamu suka nasi goreng?" },
    { speaker: "Sinta", text: "Yes, I do. It is delicious!", translation: "Ya, aku suka. Nasi goreng itu lezat!" },
    { speaker: "Raka", text: "Do you like spicy food?", translation: "Apakah kamu suka makanan pedas?" },
    { speaker: "Sinta", text: "No, I don't. It is too spicy for me.", translation: "Tidak, aku tidak suka. Itu terlalu pedas untukku." },
    { speaker: "Raka", text: "What do you like to drink?", translation: "Kamu suka minum apa?" },
    { speaker: "Sinta", text: "I like orange juice. What about you?", translation: "Aku suka jus jeruk. Kalau kamu?" },
    { speaker: "Raka", text: "I like milk. Let's buy some juice and milk!", translation: "Aku suka susu. Ayo beli jus dan susu!" },
  ],
  practice: [
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "I ___ rice and chicken.",
      options: ["like", "likes", "liking"],
      answer: "like",
      explanation: "Untuk I, pakai like tanpa -s: I like rice.",
    },
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "She ___ orange juice.",
      options: ["like", "likes", "don't like"],
      answer: "likes",
      explanation: "Untuk she, like ditambah -s menjadi likes.",
    },
    {
      type: "fill",
      instruction: "Isi bagian kosong dengan kata yang tepat.",
      question: "Do you like fish? — No, I ___.",
      answer: "don't",
      explanation: "Jawaban pendek untuk tidak suka adalah \"No, I don't.\"",
    },
    {
      type: "fill",
      instruction: "Isi bagian kosong dengan kata yang tepat.",
      question: "I'd like ___ water, please.",
      answer: "some",
      explanation: "Water tidak bisa dihitung, jadi pakai some: some water.",
    },
    {
      type: "arrange",
      instruction: "Susun kata-kata ini menjadi kalimat yang benar.",
      question: "like / I / delicious / fruit",
      answer: "I like delicious fruit",
      explanation: "Urutan yang benar: I + like + delicious fruit.",
    },
  ],
  summary: [
    "Food artinya makanan, drinks artinya minuman.",
    "I like... untuk suka, I don't like... untuk tidak suka.",
    "Untuk he/she pakai likes dan doesn't like.",
    "Tanya temanmu: Do you like...? — Yes, I do. / No, I don't.",
  ],
  writingTask:
    "Tulis 4 kalimat tentang makanan kesukaanmu dan keluargamu. Contoh: I like fried rice. My sister likes milk. I don't like spicy food. My favourite food is chicken soup.",
  readingPassage:
    "Nadia is ten years old. She likes bread and milk for breakfast. Her favourite food is fried chicken and rice. She does not like spicy food. After school, Nadia drinks orange juice with her friend Putri. Putri likes fruit very much. They are happy and healthy.",
  readingQuestions: [
    {
      type: "mcq",
      question: "What does Nadia like for breakfast?",
      options: ["Bread and milk", "Fish and rice", "Spicy food"],
      answer: "Bread and milk",
      explanation: "Di cerita tertulis Nadia suka roti dan susu untuk sarapan.",
    },
    {
      type: "mcq",
      question: "What is Nadia's favourite food?",
      options: ["Orange juice", "Fried chicken and rice", "Fruit"],
      answer: "Fried chicken and rice",
      explanation: "Makanan kesukaan Nadia adalah ayam goreng dan nasi.",
    },
    {
      type: "truefalse",
      question: "Nadia likes spicy food.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Salah. Nadia tidak suka makanan pedas.",
    },
  ],
  listeningText:
    "Hello! My name is Bima. I like rice, chicken, and eggs. I don't like vegetables, but my mum says vegetables are good for me. My favourite drink is milk. Yummy!",
  listeningQuestions: [
    {
      type: "mcq",
      question: "What does Bima like?",
      options: ["Rice, chicken, and eggs", "Fish and spicy food", "Bread and juice"],
      answer: "Rice, chicken, and eggs",
      explanation: "Bima bilang ia suka nasi, ayam, dan telur.",
    },
    {
      type: "truefalse",
      question: "Bima likes vegetables.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Salah. Bima tidak suka sayuran.",
    },
    {
      type: "mcq",
      question: "What is Bima's favourite drink?",
      options: ["Juice", "Water", "Milk"],
      answer: "Milk",
      explanation: "Minuman kesukaan Bima adalah susu.",
    },
  ],
  quiz: [
    {
      type: "mcq",
      question: "What is \"nasi\" in English?",
      options: ["Bread", "Rice", "Egg"],
      answer: "Rice",
      explanation: "Nasi dalam Bahasa Inggris adalah rice.",
    },
    {
      type: "mcq",
      question: "He ___ like fish.",
      options: ["don't", "doesn't", "isn't"],
      answer: "doesn't",
      explanation: "Untuk he, pakai doesn't like.",
    },
    {
      type: "mcq",
      question: "Do you like milk? — Yes, I ___.",
      options: ["do", "does", "am"],
      answer: "do",
      explanation: "Jawaban pendeknya: Yes, I do.",
    },
    {
      type: "truefalse",
      question: "\"She likes juice\" is correct.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Benar. Untuk she, pakai likes dengan -s.",
    },
    {
      type: "truefalse",
      question: "\"I want a water\" is correct.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Salah. Water tidak bisa dihitung, jadi: I want some water.",
    },
    {
      type: "fill",
      question: "My favourite ___ is fried chicken.",
      answer: "food",
      explanation: "Fried chicken adalah makanan, jadi favourite food.",
    },
    {
      type: "fill",
      question: "This soup is very ___. I love it!",
      answer: "delicious",
      explanation: "Delicious artinya lezat atau enak.",
    },
    {
      type: "arrange",
      question: "Arrange the words: don't / I / spicy / like / food",
      answer: "I don't like spicy food",
      explanation: "Urutan yang benar: I don't like spicy food.",
    },
  ],
};
