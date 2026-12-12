import type { KidsChapter } from "../../lib/types";

/** A1-12 versi anak · At Home — ruangan dan perabot di rumahku, there is/are, posisi benda. */
export const kidsChapter: KidsChapter = {
  chapterId: "a1-12",
  titleKid: "Jelajah Rumahku",
  intro:
    "Halo, penjelajah cilik! Hari ini kita jalan-jalan keliling rumah sambil belajar Bahasa Inggris. Kamu akan belajar nama ruangan, perabot, dan cara bilang di mana letak benda-bendamu. Ayo mulai petualangannya!",
  objectives: [
    "Menyebutkan nama ruangan dan perabot di rumah dalam Bahasa Inggris.",
    "Bilang ada benda dengan \"There is...\" dan \"There are...\".",
    "Menjelaskan letak benda dengan in, on, under, dan next to.",
  ],
  theory: [
    {
      heading: "Ruangan di Rumahku",
      content:
        "Setiap ruangan punya nama dalam Bahasa Inggris. Kita tidur di bedroom (kamar tidur), memasak di kitchen (dapur), mandi di bathroom (kamar mandi), dan berkumpul bersama keluarga di living room (ruang keluarga).",
      formula: "bedroom · kitchen · bathroom · living room",
      bullets: [
        "I sleep in my bedroom. (Aku tidur di kamarku.)",
        "Mum cooks in the kitchen. (Ibu memasak di dapur.)",
        "We watch TV in the living room. (Kami menonton TV di ruang keluarga.)",
      ],
    },
    {
      heading: "Ada Benda: There Is dan There Are",
      content:
        "Untuk bilang ada satu benda, pakai \"There is...\". Untuk benda yang banyak (lebih dari satu), pakai \"There are...\". Kalau bendanya tidak ada, pakai \"There isn't...\" atau \"There aren't...\".",
      formula: "There is a bed in my room. · There are two chairs in the kitchen.",
      bullets: [
        "Satu benda: There is a lamp on the table.",
        "Banyak benda: There are three books on the desk.",
        "Tidak ada: There isn't a TV in my bedroom.",
      ],
    },
    {
      heading: "Di Mana Letaknya? In, On, Under, Next To",
      content:
        "Kata kecil ini memberi tahu letak benda. In artinya di dalam, on artinya di atas, under artinya di bawah, dan next to artinya di sebelah. Contohnya: The cat is under the bed. Kucingnya bersembunyi di bawah tempat tidur!",
      formula: "in the box · on the table · under the bed · next to the door",
      bullets: [
        "The book is on the table. (Bukunya di atas meja.)",
        "The ball is under the chair. (Bolanya di bawah kursi.)",
        "The lamp is next to my bed. (Lampunya di sebelah tempat tidurku.)",
      ],
    },
  ],
  commonMistakes: [
    {
      wrong: "There is two chairs in the kitchen.",
      correct: "There are two chairs in the kitchen.",
      note: "Two chairs itu banyak, jadi pakai There are, bukan There is.",
    },
    {
      wrong: "The book is in the table.",
      correct: "The book is on the table.",
      note: "Buku ada di atas meja, jadi pakai on, bukan in.",
    },
  ],
  vocabulary: [
    { word: "kitchen", translation: "dapur", emoji: "🍳", example: "Mum cooks rice in the kitchen.", exampleTranslation: "Ibu memasak nasi di dapur." },
    { word: "bedroom", translation: "kamar tidur", emoji: "🛏️", example: "My bedroom is small and tidy.", exampleTranslation: "Kamar tidurku kecil dan rapi." },
    { word: "bathroom", translation: "kamar mandi", emoji: "🚿", example: "I brush my teeth in the bathroom.", exampleTranslation: "Aku menyikat gigi di kamar mandi." },
    { word: "living room", translation: "ruang keluarga", emoji: "🏠", example: "We play games in the living room.", exampleTranslation: "Kami bermain di ruang keluarga." },
    { word: "bed", translation: "tempat tidur", emoji: "🛌", example: "The cat sleeps on my bed.", exampleTranslation: "Kucing itu tidur di tempat tidurku." },
    { word: "table", translation: "meja", emoji: "🪑", example: "There is a cake on the table.", exampleTranslation: "Ada kue di atas meja." },
    { word: "chair", translation: "kursi", emoji: "💺", example: "There are four chairs in the kitchen.", exampleTranslation: "Ada empat kursi di dapur." },
    { word: "sofa", translation: "sofa", emoji: "🛋️", example: "Dad reads a book on the sofa.", exampleTranslation: "Ayah membaca buku di sofa." },
    { word: "lamp", translation: "lampu", emoji: "💡", example: "The lamp is next to my bed.", exampleTranslation: "Lampu itu di sebelah tempat tidurku." },
    { word: "television", translation: "televisi", emoji: "📺", example: "There is a television in the living room.", exampleTranslation: "Ada televisi di ruang keluarga." },
    { word: "fridge", translation: "kulkas", emoji: "🧊", example: "The milk is in the fridge.", exampleTranslation: "Susunya ada di dalam kulkas." },
    { word: "window", translation: "jendela", emoji: "🪟", example: "I can see the garden from the window.", exampleTranslation: "Aku bisa melihat kebun dari jendela." },
  ],
  examples: [
    { en: "There is a bed in my bedroom.", id: "Ada tempat tidur di kamar tidurku." },
    { en: "There are two chairs in the kitchen.", id: "Ada dua kursi di dapur." },
    { en: "The book is on the table.", id: "Buku itu di atas meja." },
    { en: "The cat is under the sofa.", id: "Kucing itu di bawah sofa." },
    { en: "The lamp is next to my bed.", id: "Lampu itu di sebelah tempat tidurku." },
    { en: "There isn't a television in my room.", id: "Tidak ada televisi di kamarku." },
    { en: "My toys are in the box.", id: "Mainanku ada di dalam kotak." },
    { en: "We eat together in the kitchen.", id: "Kami makan bersama di dapur." },
  ],
  dialogueTitle: "Raka Menunjukkan Kamarnya",
  dialogue: [
    { speaker: "Dika", text: "Wow, Raka! Your bedroom is tidy.", translation: "Wah, Raka! Kamar tidurmu rapi." },
    { speaker: "Raka", text: "Thank you! There is a bed and a small table.", translation: "Terima kasih! Ada tempat tidur dan meja kecil." },
    { speaker: "Dika", text: "Where are your books?", translation: "Di mana buku-bukumu?" },
    { speaker: "Raka", text: "They are on the table, next to the lamp.", translation: "Buku-buku itu di atas meja, di sebelah lampu." },
    { speaker: "Dika", text: "Is there a television in your room?", translation: "Apakah ada televisi di kamarmu?" },
    { speaker: "Raka", text: "No, there isn't. The television is in the living room.", translation: "Tidak ada. Televisinya ada di ruang keluarga." },
    { speaker: "Dika", text: "Look! Your cat is under the bed!", translation: "Lihat! Kucingmu ada di bawah tempat tidur!" },
  ],
  practice: [
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "There ___ a lamp on the table.",
      options: ["is", "are", "am"],
      answer: "is",
      explanation: "Satu lampu, jadi pakai There is.",
    },
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "There ___ three chairs in the kitchen.",
      options: ["is", "are", "isn't"],
      answer: "are",
      explanation: "Tiga kursi itu banyak, jadi pakai There are.",
    },
    {
      type: "fill",
      instruction: "Isi bagian kosong dengan kata yang tepat.",
      question: "The milk is ___ the fridge.",
      answer: "in",
      explanation: "Susu ada di dalam kulkas, jadi pakai in.",
    },
    {
      type: "fill",
      instruction: "Isi bagian kosong dengan kata yang tepat.",
      question: "We sleep in the ___.",
      answer: "bedroom",
      explanation: "Kita tidur di kamar tidur: bedroom.",
    },
    {
      type: "arrange",
      instruction: "Susun kata-kata ini menjadi kalimat yang benar.",
      question: "cat / the / under / is / bed / the",
      answer: "The cat is under the bed",
      explanation: "Urutan yang benar: The cat is under the bed.",
    },
  ],
  summary: [
    "Bedroom, kitchen, bathroom, dan living room adalah nama ruangan.",
    "There is untuk satu benda, There are untuk banyak benda.",
    "In = di dalam, on = di atas, under = di bawah, next to = di sebelah.",
    "Kamu sekarang bisa menceritakan rumahmu dalam Bahasa Inggris!",
  ],
  writingTask:
    "Tulis 4 kalimat tentang kamarmu. Contoh: There is a bed in my bedroom. My books are on the table. The lamp is next to my bed. There isn't a television in my room.",
  readingPassage:
    "Putri lives in a small house with her family. There are three bedrooms and one kitchen. In the living room, there is a sofa and a television. Putri's bedroom is tidy. Her books are on the table and her toys are in a box. Her cat, Mimi, sleeps under her bed. Putri loves her home very much.",
  readingQuestions: [
    {
      type: "mcq",
      question: "How many bedrooms are there in Putri's house?",
      options: ["One", "Two", "Three"],
      answer: "Three",
      explanation: "Di cerita tertulis ada tiga kamar tidur.",
    },
    {
      type: "mcq",
      question: "Where are Putri's toys?",
      options: ["On the table", "In a box", "Under the bed"],
      answer: "In a box",
      explanation: "Mainan Putri ada di dalam kotak.",
    },
    {
      type: "truefalse",
      question: "Mimi sleeps on Putri's bed.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Salah. Mimi tidur di bawah tempat tidur Putri.",
    },
  ],
  listeningText:
    "This is my house. There is a kitchen and a living room. In my bedroom, there is a bed, a table, and a chair. My bag is under the table. I love my bedroom!",
  listeningQuestions: [
    {
      type: "mcq",
      question: "What is in the bedroom?",
      options: ["A bed, a table, and a chair", "A sofa and a television", "A fridge and a lamp"],
      answer: "A bed, a table, and a chair",
      explanation: "Di kamar ada tempat tidur, meja, dan kursi.",
    },
    {
      type: "mcq",
      question: "Where is the bag?",
      options: ["On the bed", "Under the table", "In the kitchen"],
      answer: "Under the table",
      explanation: "Tasnya ada di bawah meja.",
    },
    {
      type: "truefalse",
      question: "There is a living room in the house.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Benar. Ada dapur dan ruang keluarga di rumah itu.",
    },
  ],
  quiz: [
    {
      type: "mcq",
      question: "Where do we cook?",
      options: ["In the bathroom", "In the kitchen", "In the bedroom"],
      answer: "In the kitchen",
      explanation: "Kita memasak di dapur: kitchen.",
    },
    {
      type: "mcq",
      question: "There ___ two windows in my room.",
      options: ["is", "are", "am"],
      answer: "are",
      explanation: "Dua jendela itu banyak, jadi pakai There are.",
    },
    {
      type: "mcq",
      question: "The book is ___ the table.",
      options: ["on", "under the door", "next"],
      answer: "on",
      explanation: "Buku di atas meja: on the table.",
    },
    {
      type: "truefalse",
      question: "\"There is a chair in the kitchen\" is correct.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Benar. Satu kursi memakai There is.",
    },
    {
      type: "truefalse",
      question: "\"There are a bed in my room\" is correct.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Salah. Satu tempat tidur memakai There is.",
    },
    {
      type: "fill",
      question: "I brush my teeth in the ___.",
      answer: "bathroom",
      explanation: "Kita menyikat gigi di kamar mandi: bathroom.",
    },
    {
      type: "fill",
      question: "The lamp is next ___ my bed.",
      answer: "to",
      explanation: "Di sebelah adalah next to.",
    },
    {
      type: "arrange",
      question: "Arrange the words: is / there / sofa / a / living room / in / the",
      answer: "There is a sofa in the living room",
      explanation: "Urutan yang benar: There is a sofa in the living room.",
    },
  ],
};
