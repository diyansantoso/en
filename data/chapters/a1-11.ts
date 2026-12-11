import type { Chapter } from "../../lib/types";

/** A1-11 · Food and Drinks — makanan dan minuman, suka/tidak suka, memesan makanan. */
export const chapter: Chapter = {
  id: "a1-11",
  level: "A1",
  number: 11,
  title: "Food and Drinks",
  titleId: "Makanan dan Minuman",
  objectives: [
    "Menyebutkan nama-nama makanan dan minuman umum dalam Bahasa Inggris.",
    "Menyatakan suka dan tidak suka dengan “I like…” dan “I don't like…”.",
    "Bertanya dan menjawab tentang makanan favorit dengan “Do you like…?”.",
    "Memesan makanan dan minuman sederhana di restoran atau warung.",
  ],
  competencies: [
    "Mampu berbicara tentang makanan favorit dan makanan yang tidak disukai.",
    "Mampu memesan makanan dan minuman dengan sopan.",
    "Mampu bertanya tentang makanan orang lain dengan pertanyaan Yes/No.",
  ],
  estimatedMinutes: 30,
  introductionId:
    "Makanan adalah topik percakapan yang paling mudah dan paling sering muncul. Dalam bab ini kamu akan belajar nama-nama makanan dan minuman, cara mengatakan apa yang kamu suka, dan cara memesan di restoran. Kamu akan memakai kembali Simple Present dan pertanyaan Yes/No dari bab-bab sebelumnya.",
  introductionEn:
    "Food is the easiest and most common topic of conversation. In this lesson, you will learn the names of foods and drinks, how to say what you like, and how to order in a restaurant. You will use the Simple Present and Yes/No questions from the earlier lessons again.",
  whenToUse:
    "Kamu memakai kosakata ini setiap hari: saat makan bersama keluarga, membeli makanan, memesan di restoran, atau bertanya kepada teman apa makanan favoritnya. “What do you like to eat?” adalah pertanyaan pembuka percakapan yang sangat natural.",
  theory: [
    {
      heading: "Food and Drink Words",
      content:
        "Makanan (food) dan minuman (drinks) adalah kata benda. Beberapa makanan bisa dihitung (countable), misalnya an apple, two eggs. Beberapa tidak bisa dihitung (uncountable), misalnya rice, water, milk. Untuk yang tidak bisa dihitung, kita tidak memakai “a” atau “an” dan tidak menambahkan “-s”. Kita memakai “some” untuk jumlah yang tidak pasti: some rice, some water.",
      formula: "Countable: an apple / two apples · Uncountable: some rice / some water (tanpa a/an dan tanpa -s)",
      bullets: [
        "Countable: apple, egg, banana, sandwich, cake.",
        "Uncountable: rice, bread, water, milk, coffee, tea, sugar, salt.",
        "Pakai “some” sebelum kata benda uncountable: I want some water.",
      ],
    },
    {
      heading: "Like and Don't Like",
      content:
        "Untuk menyatakan suka, gunakan “like” + kata benda atau kata kerja + “-ing”. Untuk menyatakan tidak suka, gunakan “don't like”. Bentuk ini memakai Simple Present, jadi untuk “he” dan “she” tambahkan “-s”: She likes coffee. He doesn't like tea.",
      formula: "I like rice. · I don't like fish. · She likes coffee. · He doesn't like tea.",
      bullets: [
        "I like + noun: I like bread.",
        "I like + verb-ing: I like cooking.",
        "I don't like + noun: I don't like spicy food.",
        "He/She + likes / doesn't like: She likes tea. He doesn't like milk.",
      ],
    },
    {
      heading: "Asking About Food: Do You Like…?",
      content:
        "Untuk bertanya tentang kesukaan orang lain, gunakan “Do you like…?” Jawaban pendeknya adalah “Yes, I do.” atau “No, I don't.” Untuk orang ketiga, gunakan “Does she like…?” dengan jawaban “Yes, she does.” atau “No, she doesn't.”",
      formula: "Do you like rice? — Yes, I do. / No, I don't. · Does he like coffee? — Yes, he does. / No, he doesn't.",
      bullets: [
        "Do you like + noun? — Yes, I do. / No, I don't.",
        "What is your favourite food? — My favourite food is fried rice.",
        "What do you like to drink? — I like to drink orange juice.",
      ],
    },
    {
      heading: "Ordering Food and Drinks",
      content:
        "Saat memesan makanan, gunakan kalimat sopan “I would like…” (disingkat “I'd like…”). Kata “please” membuat permintaan lebih sopan. Pelayan biasanya bertanya “What would you like?” atau “Can I help you?” dan di akhir berkata “Anything else?” (Ada lagi?).",
      formula: "I'd like a sandwich, please. · I'd like some water, please. · Can I have a coffee, please?",
      bullets: [
        "Waiter: What would you like? — You: I'd like fried rice, please.",
        "Can I have + noun: Can I have a glass of water, please?",
        "Anything else? — No, thank you. / Yes, a tea, please.",
        "I'd like = I would like (lebih sopan daripada “I want”).",
      ],
    },
  ],
  commonMistakes: [
    {
      wrong: "I like eat rice.",
      correct: "I like rice. / I like eating rice.",
      note: "Setelah “like”, pakai kata benda atau kata kerja + “-ing”, bukan kata kerja biasa.",
    },
    {
      wrong: "She like coffee.",
      correct: "She likes coffee.",
      note: "Untuk he/she/it, kata kerja tambah “-s” pada Simple Present.",
    },
    {
      wrong: "Do you like some coffee?",
      correct: "Do you like coffee?",
      note: "“Some” tidak dipakai dalam pertanyaan umum tentang kesukaan; “some” dipakai untuk tawaran atau permintaan: “Would you like some coffee?”",
    },
    {
      wrong: "I want a water, please.",
      correct: "I'd like some water, please.",
      note: "“Water” tidak bisa dihitung, jadi tidak memakai “a”. “I'd like” juga lebih sopan daripada “I want”.",
    },
  ],
  vocabulary: [
    { word: "rice", translation: "nasi", phonetic: "/raɪs/", example: "I eat rice every day.", exampleTranslation: "Aku makan nasi setiap hari." },
    { word: "bread", translation: "roti", phonetic: "/bred/", example: "I eat bread for breakfast.", exampleTranslation: "Aku makan roti untuk sarapan." },
    { word: "chicken", translation: "ayam (daging ayam)", phonetic: "/ˈtʃɪkɪn/", example: "We eat fried chicken on Sunday.", exampleTranslation: "Kami makan ayam goreng pada hari Minggu." },
    { word: "fish", translation: "ikan", phonetic: "/fɪʃ/", example: "Do you like fish?", exampleTranslation: "Apakah kamu suka ikan?" },
    { word: "egg", translation: "telur", phonetic: "/eɡ/", example: "I eat two eggs in the morning.", exampleTranslation: "Aku makan dua telur di pagi hari." },
    { word: "fruit", translation: "buah", phonetic: "/fruːt/", example: "Apples and bananas are fruit.", exampleTranslation: "Apel dan pisang adalah buah." },
    { word: "vegetable", translation: "sayuran", phonetic: "/ˈvedʒtəbəl/", example: "Carrots and spinach are vegetables.", exampleTranslation: "Wortel dan bayam adalah sayuran." },
    { word: "milk", translation: "susu", phonetic: "/mɪlk/", example: "I drink a glass of milk every morning.", exampleTranslation: "Aku minum segelas susu setiap pagi." },
    { word: "water", translation: "air", phonetic: "/ˈwɔːtər/", example: "Please give me some water.", exampleTranslation: "Tolong beri aku air." },
    { word: "coffee", translation: "kopi", phonetic: "/ˈkɒfi/", example: "My father drinks coffee every morning.", exampleTranslation: "Ayahku minum kopi setiap pagi." },
    { word: "tea", translation: "teh", phonetic: "/tiː/", example: "I like hot tea in the morning.", exampleTranslation: "Aku suka teh panas di pagi hari." },
    { word: "juice", translation: "jus", phonetic: "/dʒuːs/", example: "Orange juice is my favourite drink.", exampleTranslation: "Jus jeruk adalah minuman favoritku." },
    { word: "sugar", translation: "gula", phonetic: "/ˈʃʊɡər/", example: "I put two spoons of sugar in my tea.", exampleTranslation: "Aku memasukkan dua sendok gula ke dalam tehku." },
    { word: "spicy", translation: "pedas", phonetic: "/ˈspaɪsi/", example: "I don't like spicy food.", exampleTranslation: "Aku tidak suka makanan pedas." },
    { word: "delicious", translation: "lezat / enak", phonetic: "/dɪˈlɪʃəs/", example: "This fried rice is delicious!", exampleTranslation: "Nasi goreng ini lezat sekali!" },
  ],
  examples: [
    { en: "I like rice and chicken.", id: "Aku suka nasi dan ayam." },
    { en: "She doesn't like spicy food.", id: "Dia (perempuan) tidak suka makanan pedas." },
    { en: "Do you like coffee?", id: "Apakah kamu suka kopi?" },
    { en: "Yes, I do. I drink coffee every morning.", id: "Ya. Aku minum kopi setiap pagi." },
    { en: "What is your favourite food?", id: "Apa makanan favoritmu?" },
    { en: "My favourite food is fried rice.", id: "Makanan favoritku adalah nasi goreng." },
    { en: "I would like a sandwich, please.", id: "Aku mau sandwich, tolong." },
    { en: "Can I have some water, please?", id: "Bolehkah aku minta air?" },
    { en: "This soup is delicious.", id: "Sup ini lezat." },
    { en: "He likes tea, but he doesn't like milk.", id: "Dia (laki-laki) suka teh, tapi dia tidak suka susu." },
  ],
  dialogueTitle: "At a Restaurant — Ordering Lunch",
  dialogue: [
    { speaker: "Waiter", text: "Good afternoon. Can I help you?", translation: "Selamat siang. Ada yang bisa saya bantu?" },
    { speaker: "Anna", text: "Yes, please. I'd like fried rice and a glass of orange juice.", translation: "Ya, tolong. Saya mau nasi goreng dan segelas jus jeruk." },
    { speaker: "Waiter", text: "Would you like anything else?", translation: "Ada lagi yang Anda inginkan?" },
    { speaker: "Anna", text: "No, thank you. That's all.", translation: "Tidak, terima kasih. Itu saja." },
    { speaker: "Waiter", text: "Okay. One fried rice and one orange juice.", translation: "Baik. Satu nasi goreng dan satu jus jeruk." },
    { speaker: "Anna", text: "Thank you. How much is it?", translation: "Terima kasih. Berapa harganya?" },
    { speaker: "Waiter", text: "Twenty-five thousand rupiah, please.", translation: "Dua puluh lima ribu rupiah." },
    { speaker: "Anna", text: "Here you are. The food is delicious!", translation: "Ini uangnya. Makanannya lezat sekali!" },
  ],
  practice: [
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "Which one is an uncountable noun?",
      options: ["apple", "egg", "rice", "banana"],
      answer: "rice",
      explanation: "“Rice” (nasi) tidak bisa dihitung — kita tidak berkata “one rice, two rices”. Apel, telur, dan pisang bisa dihitung.",
    },
    {
      type: "fill",
      instruction: "Lengkapi kalimat dengan bentuk yang benar.",
      question: "She ___ (like) coffee very much.",
      answer: "likes",
      explanation: "Untuk “she” pada Simple Present, kata kerja “like” menjadi “likes”.",
    },
    {
      type: "arrange",
      instruction: "Susun kata-kata ini menjadi kalimat yang benar.",
      question: "like / I / don't / fish",
      answer: "I don't like fish",
      explanation: "Urutan yang benar: subjek + don't + like + objek: “I don't like fish.”",
    },
    {
      type: "error",
      instruction: "Perbaiki kesalahan pada kalimat ini.",
      question: "He like tea.",
      answer: "He likes tea.",
      explanation: "Untuk “he”, kata kerja “like” harus menjadi “likes”.",
    },
    {
      type: "translate",
      instruction: "Terjemahkan kalimat ini ke Bahasa Inggris.",
      question: "Makanan favoritku adalah nasi goreng.",
      answer: "My favourite food is fried rice.",
      explanation: "“Makanan favoritku” = “My favourite food”, “adalah” = “is”, “nasi goreng” = “fried rice”.",
    },
  ],
  summary: [
    "Beberapa makanan bisa dihitung (apple, egg), beberapa tidak (rice, water, milk).",
    "“I like…” menyatakan suka; “I don't like…” menyatakan tidak suka.",
    "Untuk he/she, gunakan “likes / doesn't like”.",
    "Bertanya tentang kesukaan: “Do you like…?” — “Yes, I do. / No, I don't.”",
    "Memesan makanan dengan sopan: “I'd like…, please.” dan “Can I have…, please?”",
  ],
  keyVocabulary: ["rice", "bread", "chicken", "fruit", "vegetable", "milk", "delicious"],
  grammarPoints: [
    "Like + noun / verb-ing: I like rice. I like eating rice.",
    "Simple Present orang ketiga: She likes coffee. He doesn't like tea.",
  ],
  writingTask:
    "Tulis 6 kalimat dalam Bahasa Inggris tentang makananmu: makanan favoritmu, minuman favoritmu, satu makanan yang tidak kamu sukai, dan apa yang kamu makan untuk sarapan, makan siang, dan makan malam. Contoh: “My favourite food is fried rice. I like orange juice. I don't like spicy food. For breakfast, I eat bread and eggs.”",
  readingPassage:
    "My name is Budi. I live in Denpasar with my family. Every morning, we eat breakfast together. My mother cooks rice, eggs, and vegetables. My father drinks coffee, and I drink milk. For lunch, I eat fried rice at school. My favourite food is fried chicken with rice. I don't like spicy food. In the evening, we drink tea and eat fruit. Apples and bananas are my favourite fruit.",
  readingQuestions: [
    {
      type: "mcq",
      question: "What does Budi eat for breakfast?",
      options: ["Bread and coffee", "Rice, eggs, and vegetables", "Fried chicken", "Fruit only"],
      answer: "Rice, eggs, and vegetables",
      explanation: "Teks mengatakan: “My mother cooks rice, eggs, and vegetables.”",
    },
    {
      type: "mcq",
      question: "What is Budi's favourite food?",
      options: ["Fried rice", "Fried chicken with rice", "Spicy food", "Vegetables"],
      answer: "Fried chicken with rice",
      explanation: "Teks mengatakan: “My favourite food is fried chicken with rice.”",
    },
    {
      type: "truefalse",
      question: "Budi likes spicy food.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Teks mengatakan: “I don't like spicy food.”",
    },
  ],
  listeningText:
    "Hello, my name is Sari. I like Indonesian food. My favourite food is fried rice. I eat it every day. I like chicken and vegetables, but I don't like fish. For drinks, I like orange juice and tea. I don't like coffee. In the morning, I eat bread and drink milk. My mother cooks delicious food every day.",
  listeningQuestions: [
    {
      type: "mcq",
      question: "What is Sari's favourite food?",
      options: ["Fried chicken", "Fried rice", "Fish", "Bread"],
      answer: "Fried rice",
      explanation: "Audio mengatakan: “My favourite food is fried rice.”",
    },
    {
      type: "mcq",
      question: "Which drink does Sari NOT like?",
      options: ["Orange juice", "Tea", "Milk", "Coffee"],
      answer: "Coffee",
      explanation: "Audio mengatakan: “I don't like coffee.”",
    },
    {
      type: "truefalse",
      question: "Sari eats fried rice every day.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Audio mengatakan: “I eat it every day.”",
    },
  ],
  quiz: [
    {
      type: "mcq",
      question: "Which of these is a drink?",
      options: ["bread", "rice", "coffee", "chicken"],
      answer: "coffee",
      explanation: "“Coffee” adalah minuman. Bread, rice, dan chicken adalah makanan.",
    },
    {
      type: "mcq",
      question: "Complete the sentence: She ___ tea every morning.",
      options: ["drink", "drinks", "drinking", "drunk"],
      answer: "drinks",
      explanation: "Untuk “she” pada Simple Present, “drink” menjadi “drinks”.",
    },
    {
      type: "truefalse",
      question: "“Water” is a countable noun.",
      options: ["True", "False"],
      answer: "False",
      explanation: "“Water” tidak bisa dihitung (uncountable). Kita berkata “some water”, bukan “a water”.",
    },
    {
      type: "fill",
      question: "Complete the question: ___ you like fish?",
      answer: "Do",
      explanation: "Pertanyaan Yes/No untuk “you” memakai “Do”: “Do you like fish?”",
    },
    {
      type: "mcq",
      question: "What does “delicious” mean?",
      options: ["pedas", "lezat", "dingin", "manis"],
      answer: "lezat",
      explanation: "“Delicious” artinya lezat atau enak.",
    },
    {
      type: "arrange",
      question: "Arrange the words: like / I / orange / juice",
      answer: "I like orange juice",
      explanation: "Urutan yang benar: “I like orange juice.”",
    },
    {
      type: "mcq",
      question: "Which sentence is the most polite way to order?",
      options: ["Give me rice!", "I want rice.", "I'd like some rice, please.", "Rice now!"],
      answer: "I'd like some rice, please.",
      explanation: "“I'd like…, please.” adalah cara memesan yang sopan.",
    },
    {
      type: "truefalse",
      question: "“I don't like coffee” means the person likes coffee.",
      options: ["True", "False"],
      answer: "False",
      explanation: "“I don't like coffee” artinya orang itu TIDAK suka kopi.",
    },
    {
      type: "fill",
      question: "Complete the sentence: My favourite ___ is fried rice.",
      answer: "food",
      explanation: "“My favourite food is fried rice.” — makanan favorit.",
    },
    {
      type: "mcq",
      question: "A waiter asks: “What would you like?” What is a good answer?",
      options: ["I am fine.", "I'd like a sandwich, please.", "I like sandwiches.", "Yes, I do."],
      answer: "I'd like a sandwich, please.",
      explanation: "Untuk memesan, jawab dengan “I'd like…” + makanan yang diinginkan.",
    },
  ],
};
