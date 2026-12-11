import type { Chapter } from "../../lib/types";

/** A1-03 · Numbers, Days and Time — Angka, Hari dan Waktu. */
export const chapter: Chapter = {
  id: "a1-03",
  level: "A1",
  number: 3,
  title: "Numbers, Days and Time",
  titleId: "Angka, Hari dan Waktu",
  objectives: [
    "Menyebutkan dan menulis angka 1–100 dalam Bahasa Inggris.",
    "Menyebutkan tujuh hari dalam seminggu dan dua belas bulan dalam setahun.",
    "Menanyakan dan menyebutkan jam dengan pola “What time is it?” dan “It’s …”.",
    "Menggunakan angka untuk usia, harga, nomor telepon, dan tanggal sederhana.",
  ],
  competencies: [
    "Mampu berhitung 1–100 dan membaca angka dalam konteks sehari-hari.",
    "Mampu menyebutkan hari, bulan, dan tanggal.",
    "Mampu menanyakan dan menjawab pertanyaan tentang jam.",
  ],
  estimatedMinutes: 35,
  introductionId:
    "Angka dan waktu ada di mana-mana: harga di toko, nomor telepon, jadwal kelas, dan tanggal ulang tahun. Dalam bab ini kamu akan belajar angka 1 sampai 100, nama hari dan bulan, serta cara menanyakan dan menyebutkan jam. Setelah bab ini, kamu bisa menjawab pertanyaan sederhana seperti “How old are you?” dan “What time is it?”.",
  introductionEn:
    "Numbers and time are everywhere: prices in shops, phone numbers, class schedules, and birthdays. In this lesson, you will learn the numbers 1 to 100, the names of the days and months, and how to ask and tell the time. After this lesson, you can answer simple questions like “How old are you?” and “What time is it?”.",
  whenToUse:
    "Kamu memakai angka setiap hari: membayar di kasir, memberi nomor telepon, menyebutkan usia, membaca jam, dan membuat janji. Hari dan bulan dipakai untuk jadwal, tanggal lahir, dan rencana. Tanpa angka dan waktu, percakapan sehari-hari hampir tidak mungkin.",
  theory: [
    {
      heading: "Numbers 1–100",
      content:
        "Angka 1–10 adalah dasar: one, two, three, four, five, six, seven, eight, nine, ten. Angka 11–19 memakai akhiran “-teen”: eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen. Puluhan memakai akhiran “-ty”: twenty (20), thirty (30), forty (40), fifty (50), sixty (60), seventy (70), eighty (80), ninety (90). Angka di antaranya digabung dengan tanda hubung: twenty-one (21), thirty-five (35).",
      formula: "1–10: one … ten · 11–19: -teen · 20–90: -ty · 21: twenty-one · 100: one hundred",
      bullets: [
        "1 one, 2 two, 3 three, 4 four, 5 five, 6 six, 7 seven, 8 eight, 9 nine, 10 ten.",
        "13 thirteen (hati-hati: thirty = 30, thirteen = 13).",
        "15 fifteen (hati-hati: fifty = 50, fifteen = 15).",
        "100 = one hundred.",
      ],
    },
    {
      heading: "Days of the Week and Months of the Year",
      content:
        "Ada tujuh hari dalam seminggu: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Hari dalam Bahasa Inggris selalu ditulis dengan huruf kapital. Ada dua belas bulan: January, February, March, April, May, June, July, August, September, October, November, December. Bulan juga selalu huruf kapital.",
      bullets: [
        "Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.",
        "Weekend = Saturday + Sunday (akhir pekan).",
        "January, February, March, April, May, June, July, August, September, October, November, December.",
        "Hari dan bulan selalu diawali huruf kapital: Monday, January.",
      ],
    },
    {
      heading: "Telling the Time",
      content:
        "Untuk menanyakan jam, katakan “What time is it?” Jawabannya dimulai dengan “It’s …”. Jam tepat memakai “o’clock”: “It’s seven o’clock.” (jam tujuh tepat). Untuk menit, sebutkan jam lalu menit: “It’s seven thirty.” (jam 7.30). “Half past seven” juga berarti jam 7.30, dan “quarter past seven” berarti jam 7.15.",
      formula: "What time is it? → It’s + jam + (menit) · It’s seven o’clock. · It’s seven thirty. · It’s half past seven.",
      bullets: [
        "It’s three o’clock. — Jam tiga tepat.",
        "It’s five fifteen. — Jam 5.15.",
        "It’s half past six. — Jam 6.30.",
        "a.m. = pagi (00.00–12.00), p.m. = siang/malam (12.00–24.00).",
      ],
    },
    {
      heading: "Using Numbers in Daily Life",
      content:
        "Angka dipakai untuk usia (“How old are you?” — “I’m twenty years old.”), harga (“How much is it?” — “It’s ten thousand rupiah.”), nomor telepon (“My number is 0812 …”), dan tanggal (“Today is Monday, 11 December.”). Perhatikan: usia memakai “years old”, bukan “years”.",
      bullets: [
        "How old are you? — I’m twenty years old.",
        "How much is this book? — It’s fifty thousand rupiah.",
        "What is your phone number? — It’s 0812-3456-7890.",
        "What day is it today? — Today is Monday.",
      ],
    },
  ],
  commonMistakes: [
    {
      wrong: "“Thirteen” diucapkan sama dengan “thirty”.",
      correct: "“Thirteen” /θɜːrˈtiːn/ (tekanan di akhir) = 13. “Thirty” /ˈθɜːrti/ (tekanan di awal) = 30.",
      note: "Dengarkan tekanan suku kata: -TEEN (akhir) vs -TY (awal). Kesalahan ini sering membingungkan harga dan usia.",
    },
    {
      wrong: "“I am twenty years.” (tanpa “old”).",
      correct: "“I’m twenty years old.”",
      note: "Usia dalam Bahasa Inggris selalu memakai “years old”.",
    },
    {
      wrong: "“What time is it?” dijawab “It is seven.” tanpa “o’clock”.",
      correct: "“It’s seven o’clock.” untuk jam tepat, atau “It’s seven.” dalam percakapan santai.",
      note: "“O’clock” hanya dipakai untuk jam tepat (tanpa menit). Jangan katakan “seven thirty o’clock”.",
    },
    {
      wrong: "Hari ditulis dengan huruf kecil: “monday”, “january”.",
      correct: "“Monday”, “January” — selalu huruf kapital.",
      note: "Nama hari dan bulan adalah nama diri (proper nouns), jadi huruf pertamanya kapital.",
    },
  ],
  vocabulary: [
    { word: "one", translation: "satu", phonetic: "/wʌn/", example: "I have one book.", exampleTranslation: "Aku punya satu buku." },
    { word: "ten", translation: "sepuluh", phonetic: "/ten/", example: "Ten students are in the class.", exampleTranslation: "Sepuluh murid ada di kelas." },
    { word: "twenty", translation: "dua puluh", phonetic: "/ˈtwenti/", example: "I am twenty years old.", exampleTranslation: "Aku berumur dua puluh tahun." },
    { word: "hundred", translation: "seratus", phonetic: "/ˈhʌndrəd/", example: "One hundred students study here.", exampleTranslation: "Seratus murid belajar di sini." },
    { word: "Monday", translation: "Senin", phonetic: "/ˈmʌndeɪ/", example: "Today is Monday.", exampleTranslation: "Hari ini hari Senin." },
    { word: "Friday", translation: "Jumat", phonetic: "/ˈfraɪdeɪ/", example: "We have English class on Friday.", exampleTranslation: "Kami ada kelas Bahasa Inggris hari Jumat." },
    { word: "Sunday", translation: "Minggu", phonetic: "/ˈsʌndeɪ/", example: "Sunday is a holiday.", exampleTranslation: "Hari Minggu adalah hari libur." },
    { word: "today", translation: "hari ini", phonetic: "/təˈdeɪ/", example: "What day is it today?", exampleTranslation: "Hari apa hari ini?" },
    { word: "tomorrow", translation: "besok", phonetic: "/təˈmɒroʊ/", example: "See you tomorrow!", exampleTranslation: "Sampai jumpa besok!" },
    { word: "yesterday", translation: "kemarin", phonetic: "/ˈjestərdeɪ/", example: "Yesterday was Sunday.", exampleTranslation: "Kemarin adalah hari Minggu." },
    { word: "morning", translation: "pagi", phonetic: "/ˈmɔːrnɪŋ/", example: "I go to school in the morning.", exampleTranslation: "Aku pergi ke sekolah di pagi hari." },
    { word: "afternoon", translation: "siang / sore", phonetic: "/ˌæftərˈnuːn/", example: "We study English in the afternoon.", exampleTranslation: "Kami belajar Bahasa Inggris di siang hari." },
    { word: "evening", translation: "malam (sore hari)", phonetic: "/ˈiːvnɪŋ/", example: "I watch TV in the evening.", exampleTranslation: "Aku menonton TV di malam hari." },
    { word: "time", translation: "waktu / jam", phonetic: "/taɪm/", example: "What time is it?", exampleTranslation: "Jam berapa sekarang?" },
    { word: "o’clock", translation: "tepat (jam)", phonetic: "/əˈklɒk/", example: "It is seven o’clock.", exampleTranslation: "Sekarang jam tujuh tepat." },
  ],
  examples: [
    { en: "One, two, three, four, five.", id: "Satu, dua, tiga, empat, lima." },
    { en: "There are thirty students in my class.", id: "Ada tiga puluh murid di kelasku." },
    { en: "Today is Monday, 11 December.", id: "Hari ini Senin, 11 Desember." },
    { en: "What time is it? — It’s seven o’clock.", id: "Jam berapa sekarang? — Jam tujuh tepat." },
    { en: "It’s half past six.", id: "Sekarang jam setengah tujuh (6.30)." },
    { en: "How old are you? — I’m twenty years old.", id: "Berapa usiamu? — Aku dua puluh tahun." },
    { en: "My phone number is 0812-3456-7890.", id: "Nomor teleponku 0812-3456-7890." },
    { en: "We have English class on Friday.", id: "Kami ada kelas Bahasa Inggris hari Jumat." },
    { en: "Yesterday was Sunday. Tomorrow is Tuesday.", id: "Kemarin hari Minggu. Besok hari Selasa." },
    { en: "How much is this book? — It’s fifty thousand rupiah.", id: "Berapa harga buku ini? — Lima puluh ribu rupiah." },
  ],
  dialogueTitle: "At the Shop — Asking the Price and the Time",
  dialogue: [
    { speaker: "Diyan", text: "Good morning! How much is this book?", translation: "Selamat pagi! Berapa harga buku ini?" },
    { speaker: "Seller", text: "Good morning! It is twenty-five thousand rupiah.", translation: "Selamat pagi! Harganya dua puluh lima ribu rupiah." },
    { speaker: "Diyan", text: "Twenty-five thousand? OK, I take it.", translation: "Dua puluh lima ribu? Baik, saya ambil." },
    { speaker: "Seller", text: "Thank you! What time is it now?", translation: "Terima kasih! Jam berapa sekarang?" },
    { speaker: "Diyan", text: "It is half past nine.", translation: "Sekarang jam setengah sepuluh (9.30)." },
    { speaker: "Seller", text: "Thank you. See you on Monday!", translation: "Terima kasih. Sampai jumpa hari Senin!" },
    { speaker: "Diyan", text: "See you on Monday. Goodbye!", translation: "Sampai jumpa hari Senin. Selamat tinggal!" },
  ],
  practice: [
    {
      type: "mcq",
      instruction: "Pilih angka yang benar.",
      question: "What number is “thirty-five”?",
      options: ["13", "35", "53", "30"],
      answer: "35",
      explanation: "“Thirty-five” = 35. “Thirteen” = 13, “fifty-three” = 53.",
    },
    {
      type: "fill",
      instruction: "Lengkapi urutan angka berikut.",
      question: "Ten, eleven, twelve, _____, fourteen",
      answer: "thirteen",
      explanation: "Urutan angka: ten, eleven, twelve, thirteen, fourteen.",
    },
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "What time is it? It is 7.30.",
      options: ["It’s seven o’clock.", "It’s half past seven.", "It’s seven fifteen.", "It’s eight o’clock."],
      answer: "It’s half past seven.",
      explanation: "Jam 7.30 = “half past seven” atau “seven thirty”.",
    },
    {
      type: "arrange",
      instruction: "Susun kata-kata ini menjadi pertanyaan yang benar.",
      question: "time / is / What / it",
      answer: "What time is it",
      explanation: "Pertanyaan yang benar: “What time is it?”",
    },
    {
      type: "translate",
      instruction: "Terjemahkan kalimat ini ke Bahasa Inggris.",
      question: "Aku berumur dua puluh tahun.",
      answer: "I am twenty years old.",
      explanation: "“Aku berumur dua puluh tahun” = “I am twenty years old.” (atau “I’m twenty years old.”)",
    },
  ],
  summary: [
    "Angka 1–10: one sampai ten. 11–19 berakhiran -teen, puluhan berakhiran -ty.",
    "Bedakan thirteen (13) dan thirty (30), fifteen (15) dan fifty (50) lewat tekanan suku kata.",
    "Tujuh hari: Monday sampai Sunday. Dua belas bulan: January sampai December — selalu huruf kapital.",
    "Tanyakan jam dengan “What time is it?” dan jawab “It’s … o’clock.” untuk jam tepat.",
    "Usia memakai pola “I’m … years old.”",
  ],
  keyVocabulary: ["twenty", "hundred", "Monday", "today", "tomorrow", "time", "o’clock"],
  grammarPoints: [
    "Angka puluhan + satuan digabung dengan tanda hubung: twenty-one, thirty-five.",
    "“O’clock” hanya dipakai untuk jam tepat; untuk menit, sebutkan angka menitnya.",
  ],
  writingTask:
    "Tulis 5 kalimat dalam Bahasa Inggris tentang jadwal mingguanmu: sebutkan hari, jam, dan kegiatanmu. Contoh: “On Monday, I go to school at seven o’clock. On Friday, I study English at three o’clock.”",
  readingPassage:
    "My name is Budi. I am twenty-five years old. I go to school from Monday to Friday. My English class is on Tuesday and Friday at nine o’clock in the morning. On Saturday, I play football with my friends at four o’clock in the afternoon. On Sunday, I stay at home with my family. Today is Friday. It is eight o’clock. My English class starts at nine o’clock. I am happy today!",
  readingQuestions: [
    {
      type: "mcq",
      question: "How old is Budi?",
      options: ["Twenty years old", "Twenty-five years old", "Fifteen years old", "Thirty years old"],
      answer: "Twenty-five years old",
      explanation: "Teks mengatakan: “I am twenty-five years old.”",
    },
    {
      type: "mcq",
      question: "When is Budi’s English class?",
      options: ["On Monday and Friday", "On Tuesday and Friday", "On Saturday and Sunday", "On Monday and Tuesday"],
      answer: "On Tuesday and Friday",
      explanation: "Teks mengatakan: “My English class is on Tuesday and Friday at nine o’clock.”",
    },
    {
      type: "truefalse",
      question: "Budi plays football on Saturday at four o’clock.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Teks mengatakan: “On Saturday, I play football with my friends at four o’clock.”",
    },
  ],
  listeningText:
    "Hello, class! Today is Monday, 11 December. It is nine o’clock in the morning. We have English now. Please open your books on page twenty. There are thirty students in this class. Our next class is on Wednesday at ten o’clock. Thank you, and have a nice day!",
  listeningQuestions: [
    {
      type: "mcq",
      question: "What day is it today?",
      options: ["Tuesday", "Wednesday", "Monday", "Friday"],
      answer: "Monday",
      explanation: "Audio mengatakan: “Today is Monday, 11 December.”",
    },
    {
      type: "mcq",
      question: "What page do the students open?",
      options: ["Page ten", "Page twelve", "Page twenty", "Page thirty"],
      answer: "Page twenty",
      explanation: "Audio mengatakan: “Please open your books on page twenty.”",
    },
    {
      type: "truefalse",
      question: "The next class is on Wednesday at ten o’clock.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Audio mengatakan: “Our next class is on Wednesday at ten o’clock.”",
    },
  ],
  quiz: [
    {
      type: "mcq",
      question: "What number is “forty”?",
      options: ["14", "4", "40", "44"],
      answer: "40",
      explanation: "“Forty” = 40. “Fourteen” = 14.",
    },
    {
      type: "mcq",
      question: "Which number comes after nineteen?",
      options: ["Twenty", "Twenty-one", "Eighteen", "Thirty"],
      answer: "Twenty",
      explanation: "Setelah nineteen (19) adalah twenty (20).",
    },
    {
      type: "mcq",
      question: "What day comes after Wednesday?",
      options: ["Monday", "Tuesday", "Thursday", "Friday"],
      answer: "Thursday",
      explanation: "Urutan hari: … Tuesday, Wednesday, Thursday, Friday …",
    },
    {
      type: "truefalse",
      question: "“Fifteen” means 50.",
      options: ["True", "False"],
      answer: "False",
      explanation: "“Fifteen” = 15. Angka 50 adalah “fifty”.",
    },
    {
      type: "fill",
      question: "Complete the sentence: “It’s eight _____.” (jam delapan tepat)",
      answer: "o’clock",
      explanation: "Jam tepat memakai “o’clock”: “It’s eight o’clock.”",
    },
    {
      type: "mcq",
      question: "How do you say “Saya berumur 30 tahun” in English?",
      options: ["I am thirty years.", "I am thirty years old.", "I am thirty old.", "I have thirty years."],
      answer: "I am thirty years old.",
      explanation: "Pola yang benar: “I am … years old.”",
    },
    {
      type: "arrange",
      question: "Arrange the words: is / time / What / it",
      answer: "What time is it",
      explanation: "Pertanyaan yang benar: “What time is it?”",
    },
    {
      type: "mcq",
      question: "Which month comes after January?",
      options: ["March", "December", "February", "May"],
      answer: "February",
      explanation: "Urutan bulan: January, February, March …",
    },
    {
      type: "truefalse",
      question: "The word “monday” is correct with a small letter m.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Nama hari selalu huruf kapital: “Monday”.",
    },
    {
      type: "fill",
      question: "Complete the sentence: “Today is _____. Tomorrow is Tuesday.”",
      answer: "Monday",
      explanation: "Sehari sebelum Tuesday adalah Monday.",
    },
  ],
};
