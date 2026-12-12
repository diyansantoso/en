import type { KidsChapter } from "../../lib/types";

/** A1-07 versi anak · Hariku yang Seru. */
export const kidsChapter: KidsChapter = {
  chapterId: "a1-07",
  titleKid: "Hariku yang Seru",
  intro:
    "Halo, anak hebat! Setiap hari kamu bangun, mandi, sarapan, lalu pergi ke sekolah. Di bab ini kamu belajar menceritakan harimu dalam Bahasa Inggris, dari pagi sampai malam. Seru, kan?",
  objectives: [
    "Menyebut kegiatan sehari-hari dalam Bahasa Inggris.",
    "Menceritakan harimu dari pagi sampai malam.",
    "Memakai kata waktu in the morning, in the afternoon, dan at night.",
  ],
  theory: [
    {
      heading: "Kegiatan di Pagi Hari",
      content:
        "Pagi hari dimulai saat kamu wake up, yaitu bangun tidur. Lalu kamu brush your teeth (menggosok gigi), take a shower (mandi), get dressed (berpakaian), dan eat breakfast (sarapan). Setelah itu, go to school!",
      bullets: [
        "wake up — bangun tidur · get up — bangun dari tempat tidur",
        "brush my teeth — menggosok gigiku · take a shower — mandi",
        "get dressed — berpakaian · eat breakfast — sarapan",
        "go to school — pergi ke sekolah",
      ],
    },
    {
      heading: "Kegiatan Siang sampai Malam",
      content:
        "Di sekolah kamu belajar dan eat lunch (makan siang) bersama teman. Sore hari kamu go home (pulang), bermain, dan mengerjakan PR. Malam hari kamu eat dinner (makan malam), read a book (membaca buku), lalu go to bed (pergi tidur).",
      bullets: [
        "eat lunch — makan siang · go home — pulang",
        "do my homework — mengerjakan PR-ku · play with friends — bermain dengan teman",
        "eat dinner — makan malam · watch TV — menonton TV",
        "read a book — membaca buku · go to bed — pergi tidur",
      ],
    },
    {
      heading: "Kata Waktu: Pagi, Siang, Malam",
      content:
        "Kata waktu menjawab pertanyaan kapan. Pakai in the morning untuk pagi, in the afternoon untuk siang, in the evening untuk sore atau petang, dan at night untuk malam. Ingat, night memakai at, bukan in.",
      formula: "in the morning · in the afternoon · in the evening · at night",
      bullets: [
        "I wake up at six o'clock in the morning.",
        "I eat lunch at twelve o'clock in the afternoon.",
        "I play football in the evening.",
        "I go to bed at nine o'clock at night.",
      ],
    },
  ],
  commonMistakes: [
    {
      wrong: "I wake up in night at six o'clock.",
      correct: "I wake up at six o'clock in the morning.",
      note: "Jam enam pagi adalah in the morning. Malam memakai at night.",
    },
    {
      wrong: "I go to home at four o'clock.",
      correct: "I go home at four o'clock.",
      note: "Go home tidak memakai to. Cukup katakan go home.",
    },
  ],
  vocabulary: [
    { word: "wake up", translation: "bangun tidur", emoji: "⏰", example: "I wake up at six o'clock.", exampleTranslation: "Aku bangun tidur jam enam." },
    { word: "get up", translation: "bangun dari tempat tidur", emoji: "🛏️", example: "I get up and open the window.", exampleTranslation: "Aku bangun dari tempat tidur dan membuka jendela." },
    { word: "brush teeth", translation: "menggosok gigi", emoji: "🪥", example: "I brush my teeth every morning.", exampleTranslation: "Aku menggosok gigiku setiap pagi." },
    { word: "take a shower", translation: "mandi", emoji: "🚿", example: "I take a shower before school.", exampleTranslation: "Aku mandi sebelum ke sekolah." },
    { word: "get dressed", translation: "berpakaian", emoji: "👕", example: "I get dressed in my school uniform.", exampleTranslation: "Aku memakai seragam sekolahku." },
    { word: "eat breakfast", translation: "sarapan", emoji: "🍞", example: "I eat breakfast with my family.", exampleTranslation: "Aku sarapan bersama keluargaku." },
    { word: "go to school", translation: "pergi ke sekolah", emoji: "🎒", example: "I go to school at seven o'clock.", exampleTranslation: "Aku pergi ke sekolah jam tujuh." },
    { word: "eat lunch", translation: "makan siang", emoji: "🍱", example: "We eat lunch at school.", exampleTranslation: "Kami makan siang di sekolah." },
    { word: "go home", translation: "pulang", emoji: "🏡", example: "I go home at one o'clock.", exampleTranslation: "Aku pulang jam satu." },
    { word: "watch TV", translation: "menonton TV", emoji: "📺", example: "We watch TV in the evening.", exampleTranslation: "Kami menonton TV di petang hari." },
    { word: "read a book", translation: "membaca buku", emoji: "📖", example: "I read a book before bed.", exampleTranslation: "Aku membaca buku sebelum tidur." },
    { word: "go to bed", translation: "pergi tidur", emoji: "🌙", example: "I go to bed at nine o'clock.", exampleTranslation: "Aku pergi tidur jam sembilan." },
  ],
  examples: [
    { en: "I wake up at half past five.", id: "Aku bangun tidur jam setengah enam." },
    { en: "I brush my teeth and take a shower.", id: "Aku menggosok gigi dan mandi." },
    { en: "I eat breakfast at six o'clock.", id: "Aku sarapan jam enam." },
    { en: "I go to school with my sister.", id: "Aku pergi ke sekolah dengan adikku." },
    { en: "We eat lunch in the canteen.", id: "Kami makan siang di kantin." },
    { en: "I do my homework in the afternoon.", id: "Aku mengerjakan PR di siang hari." },
    { en: "I play with my friends in the evening.", id: "Aku bermain dengan teman-temanku di sore hari." },
    { en: "I go to bed at nine o'clock at night.", id: "Aku pergi tidur jam sembilan malam." },
  ],
  dialogueTitle: "Pagi Hari Nadia",
  dialogue: [
    { speaker: "Teacher", text: "Good morning, Nadia! What time do you wake up?", translation: "Selamat pagi, Nadia! Jam berapa kamu bangun tidur?" },
    { speaker: "Nadia", text: "I wake up at six o'clock, Miss.", translation: "Aku bangun tidur jam enam, Bu Guru." },
    { speaker: "Teacher", text: "What do you do in the morning?", translation: "Apa yang kamu lakukan di pagi hari?" },
    { speaker: "Nadia", text: "I brush my teeth, take a shower, and eat breakfast.", translation: "Aku menggosok gigi, mandi, dan sarapan." },
    { speaker: "Teacher", text: "What time do you go to school?", translation: "Jam berapa kamu pergi ke sekolah?" },
    { speaker: "Nadia", text: "I go to school at seven o'clock.", translation: "Aku pergi ke sekolah jam tujuh." },
    { speaker: "Teacher", text: "And what time do you go to bed?", translation: "Lalu jam berapa kamu pergi tidur?" },
    { speaker: "Nadia", text: "I go to bed at nine o'clock at night.", translation: "Aku pergi tidur jam sembilan malam." },
  ],
  practice: [
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "I ____ my teeth every morning.",
      options: ["brush", "eat", "watch"],
      answer: "brush",
      explanation: "Menggosok gigi adalah brush my teeth.",
    },
    {
      type: "fill",
      instruction: "Isi titik-titik dengan kata yang tepat.",
      question: "I eat ____ at seven o'clock in the morning.",
      answer: "breakfast",
      explanation: "Makan di pagi hari adalah breakfast (sarapan).",
    },
    {
      type: "arrange",
      instruction: "Susun kata-kata ini menjadi kalimat yang benar.",
      question: "school / go / I / to / seven / at",
      answer: "I go to school at seven",
      explanation: "Urutan yang benar: I go to school at seven.",
    },
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "I go to bed at nine o'clock ____.",
      options: ["in the morning", "at night", "in the afternoon"],
      answer: "at night",
      explanation: "Jam sembilan malam memakai at night.",
    },
    {
      type: "fill",
      instruction: "Isi titik-titik dengan kata yang tepat.",
      question: "After school, I go ____ and eat lunch.",
      answer: "home",
      explanation: "Pulang adalah go home, tanpa kata to.",
    },
  ],
  summary: [
    "Pagi hari: wake up, brush teeth, take a shower, eat breakfast, go to school.",
    "Siang dan sore: eat lunch, go home, do homework, play with friends.",
    "Malam hari: eat dinner, read a book, go to bed.",
    "Kata waktu: in the morning, in the afternoon, in the evening, at night.",
  ],
  writingTask:
    "Tulis 5 kalimat tentang harimu. Contoh: I wake up at six o'clock. I eat breakfast with my mother. I go to school at seven. I play in the evening. I go to bed at nine.",
  readingPassage:
    "Dika is ten years old. He wakes up at half past five every morning. He brushes his teeth and takes a shower. Then he eats breakfast with his family. He goes to school at seven o'clock. In the afternoon, he does his homework and plays football with his friends. At night, he reads a book and goes to bed at nine o'clock.",
  readingQuestions: [
    {
      type: "mcq",
      question: "What time does Dika wake up?",
      options: ["At half past five", "At seven o'clock", "At nine o'clock"],
      answer: "At half past five",
      explanation: "Teks berkata: He wakes up at half past five.",
    },
    {
      type: "truefalse",
      question: "Dika eats breakfast alone.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Dika sarapan bersama keluarganya: with his family.",
    },
    {
      type: "mcq",
      question: "What does Dika do in the afternoon?",
      options: ["He goes to school", "He does his homework and plays football", "He goes to bed"],
      answer: "He does his homework and plays football",
      explanation: "Teks berkata: In the afternoon, he does his homework and plays football.",
    },
  ],
  listeningText:
    "Hi! I am Sinta. I wake up at six o'clock in the morning. I eat breakfast and go to school at seven. I eat lunch at school with my friends. In the evening, I help my mother and read a story book. I go to bed at nine o'clock.",
  listeningQuestions: [
    {
      type: "mcq",
      question: "What time does Sinta go to school?",
      options: ["At six o'clock", "At seven o'clock", "At nine o'clock"],
      answer: "At seven o'clock",
      explanation: "Audio berkata: go to school at seven.",
    },
    {
      type: "truefalse",
      question: "Sinta eats lunch at home.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Sinta makan siang di sekolah: I eat lunch at school.",
    },
    {
      type: "mcq",
      question: "What does Sinta do in the evening?",
      options: ["She plays football", "She helps her mother and reads a book", "She watches TV"],
      answer: "She helps her mother and reads a book",
      explanation: "Audio berkata: I help my mother and read a story book.",
    },
  ],
  quiz: [
    {
      type: "mcq",
      question: "What is 'mandi' in English?",
      options: ["take a shower", "get dressed", "wake up"],
      answer: "take a shower",
      explanation: "Mandi dalam Bahasa Inggris adalah take a shower.",
    },
    {
      type: "truefalse",
      question: "'Eat lunch' means makan malam.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Eat lunch artinya makan siang. Makan malam adalah eat dinner.",
    },
    {
      type: "fill",
      question: "I ____ up at six o'clock in the morning.",
      answer: "wake",
      explanation: "Bangun tidur adalah wake up.",
    },
    {
      type: "arrange",
      question: "Arrange the words: breakfast / eat / I / morning / the / in",
      answer: "I eat breakfast in the morning",
      explanation: "Urutan yang benar: I eat breakfast in the morning.",
    },
    {
      type: "mcq",
      question: "I read a book ____ I go to bed.",
      options: ["before", "after lunch", "in the morning"],
      answer: "before",
      explanation: "Aku membaca buku sebelum tidur: before I go to bed.",
    },
    {
      type: "fill",
      question: "We play football in the ____. (sore hari)",
      answer: "evening",
      explanation: "Sore atau petang hari adalah in the evening.",
    },
    {
      type: "truefalse",
      question: "'Go home' means pulang.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Go home artinya pulang ke rumah.",
    },
    {
      type: "arrange",
      question: "Arrange the words: to / go / I / bed / nine / at",
      answer: "I go to bed at nine",
      explanation: "Urutan yang benar: I go to bed at nine.",
    },
  ],
};
