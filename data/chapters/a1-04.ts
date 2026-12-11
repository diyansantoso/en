import type { Chapter } from "../../lib/types";

/** A1-04 · Personal Information — Informasi Pribadi. */
export const chapter: Chapter = {
  id: "a1-04",
  level: "A1",
  number: 4,
  title: "Personal Information",
  titleId: "Informasi Pribadi",
  objectives: [
    "Menanyakan dan menyebutkan nama, usia, asal, dan pekerjaan.",
    "Menyebutkan nomor telepon dan alamat email dengan benar.",
    "Menanyakan dan menyebutkan kewarganegaraan dan bahasa yang dikuasai.",
    "Mengisi formulir sederhana dengan informasi pribadi dalam Bahasa Inggris.",
  ],
  competencies: [
    "Mampu menjawab pertanyaan pribadi dasar dalam percakapan dan wawancara singkat.",
    "Mampu mengeja nama dan alamat email huruf demi huruf.",
    "Mampu menulis biodata singkat dalam Bahasa Inggris.",
  ],
  estimatedMinutes: 30,
  introductionId:
    "Setiap kali mendaftar sesuatu — kursus, pekerjaan, atau akun baru — kamu diminta informasi pribadi: nama, usia, alamat, nomor telepon, dan pekerjaan. Dalam bab ini kamu akan belajar bertanya dan menjawab pertanyaan-pertanyaan itu dalam Bahasa Inggris, termasuk cara mengeja email dan nomor telepon agar orang lain mencatatnya dengan benar.",
  introductionEn:
    "Every time you register for something — a course, a job, or a new account — you are asked for personal information: your name, age, address, phone number, and job. In this lesson, you will learn how to ask and answer these questions in English, including how to spell an email address and a phone number so other people write it down correctly.",
  whenToUse:
    "Informasi pribadi dipakai saat mengisi formulir, mendaftar kursus, melamar pekerjaan, membuka rekening, atau berkenalan lebih jauh dengan orang baru. Kamu juga memakainya saat memperkenalkan diri di kelas atau di tempat kerja baru.",
  theory: [
    {
      heading: "Asking About Personal Information",
      content:
        "Pertanyaan informasi pribadi memakai kata tanya Wh-: “What is your name?” (nama), “How old are you?” (usia), “Where are you from?” (asal), “Where do you live?” (tempat tinggal), “What do you do?” (pekerjaan). Jawab dengan kalimat lengkap dan singkat — jangan hanya satu kata.",
      formula: "What is your name? → My name is … · Where are you from? → I’m from … · What do you do? → I’m a + pekerjaan",
      bullets: [
        "What is your name? — My name is Diyan Santoso.",
        "How old are you? — I’m twenty-eight years old.",
        "Where are you from? — I’m from Indonesia.",
        "Where do you live? — I live in Denpasar.",
        "What do you do? — I’m a teacher. / I’m a student.",
      ],
    },
    {
      heading: "Jobs and Nationalities",
      content:
        "Pekerjaan memakai kata sandang “a/an”: “I’m a teacher”, “I’m an engineer”, “I’m a student”. Kewarganegaraan memakai “I’m + kata sifat kebangsaan”: “I’m Indonesian”, “I’m Japanese”, “I’m Australian”. Bahasa yang dikuasai memakai “I speak …”: “I speak Indonesian and English.”",
      bullets: [
        "teacher, student, doctor, driver, engineer, cook, farmer, nurse.",
        "Indonesian, English, Japanese, Chinese, Australian, American.",
        "I speak Indonesian. — Saya bisa berbahasa Indonesia.",
        "I speak a little English. — Saya bisa sedikit Bahasa Inggris.",
      ],
    },
    {
      heading: "Phone Numbers and Email Addresses",
      content:
        "Nomor telepon dibaca digit demi digit: 0812 dibaca “oh-eight-one-two” (angka 0 dibaca “oh” dalam nomor telepon). Alamat email dibaca dengan “at” untuk @ dan “dot” untuk titik: “diyan@gmail.com” dibaca “diyan at gmail dot com”. Selalu tawarkan untuk mengeja: “Can I spell it for you?”",
      formula: "0812 → “oh-eight-one-two” · @ = “at” · . = “dot” · diyan@gmail.com = “diyan at gmail dot com”",
      bullets: [
        "What is your phone number? — My number is 0812-3456-7890.",
        "What is your email address? — It is diyan@gmail.com.",
        "0 dalam nomor telepon dibaca “oh”, bukan “zero”.",
      ],
    },
    {
      heading: "Filling in a Form",
      content:
        "Formulir Bahasa Inggris memakai label yang sama dengan pertanyaan di atas: First name (nama depan), Last name / Family name (nama belakang), Age (usia), Nationality (kewarganegaraan), Address (alamat), Phone number (nomor telepon), Email, Occupation (pekerjaan). Tulis dengan huruf kapital di awal nama orang, kota, dan negara.",
      bullets: [
        "First name: Diyan · Last name: Santoso.",
        "Nationality: Indonesian.",
        "Address: Jalan Raya No. 10, Denpasar, Bali.",
        "Occupation: IT support.",
      ],
    },
  ],
  commonMistakes: [
    {
      wrong: "“I am from Indonesian.”",
      correct: "“I’m from Indonesia.” (nama negara) atau “I’m Indonesian.” (kata sifat kebangsaan).",
      note: "“From” diikuti nama negara (Indonesia), bukan kata sifat (Indonesian).",
    },
    {
      wrong: "“I am teacher.” (tanpa “a”).",
      correct: "“I’m a teacher.”",
      note: "Pekerjaan dalam Bahasa Inggris memakai “a” atau “an”: a teacher, an engineer, a student.",
    },
    {
      wrong: "“What is your job?” dijawab “I do teacher.”",
      correct: "“I’m a teacher.” atau “I work as a teacher.”",
      note: "Jangan katakan “I do teacher”. Gunakan “I’m a …” atau “I work as a …”.",
    },
    {
      wrong: "Angka 0 dalam nomor telepon dibaca “zero” dan alamat email dibaca “diyan at gmail com” tanpa “dot”.",
      correct: "0 dibaca “oh” dalam nomor telepon; email dibaca “diyan at gmail dot com”.",
      note: "“Zero” benar untuk angka biasa, tetapi dalam nomor telepon penutur asli memakai “oh”. Jangan lupa “dot” untuk titik pada email.",
    },
  ],
  vocabulary: [
    { word: "address", translation: "alamat", phonetic: "/əˈdres/", example: "What is your home address?", exampleTranslation: "Berapa alamat rumahmu?" },
    { word: "phone number", translation: "nomor telepon", phonetic: "/foʊn ˈnʌmbər/", example: "My phone number is 0812-3456-7890.", exampleTranslation: "Nomor teleponku 0812-3456-7890." },
    { word: "email", translation: "email / surel", phonetic: "/ˈiːmeɪl/", example: "What is your email address?", exampleTranslation: "Berapa alamat emailmu?" },
    { word: "age", translation: "usia / umur", phonetic: "/eɪdʒ/", example: "What is your age?", exampleTranslation: "Berapa usiamu?" },
    { word: "job", translation: "pekerjaan", phonetic: "/dʒɒb/", example: "What is your job?", exampleTranslation: "Apa pekerjaanmu?" },
    { word: "teacher", translation: "guru", phonetic: "/ˈtiːtʃər/", example: "My mother is a teacher.", exampleTranslation: "Ibuku seorang guru." },
    { word: "student", translation: "murid / mahasiswa", phonetic: "/ˈstjuːdənt/", example: "I am a student at a language school.", exampleTranslation: "Aku murid di sekolah bahasa." },
    { word: "doctor", translation: "dokter", phonetic: "/ˈdɒktər/", example: "She is a doctor at the hospital.", exampleTranslation: "Dia seorang dokter di rumah sakit." },
    { word: "engineer", translation: "insinyur / teknisi", phonetic: "/ˌendʒɪˈnɪər/", example: "My brother is an engineer.", exampleTranslation: "Kakakku seorang insinyur." },
    { word: "country", translation: "negara", phonetic: "/ˈkʌntri/", example: "Indonesia is my country.", exampleTranslation: "Indonesia adalah negaraku." },
    { word: "nationality", translation: "kewarganegaraan", phonetic: "/ˌnæʃəˈnæləti/", example: "My nationality is Indonesian.", exampleTranslation: "Kewarganegaraanku adalah Indonesia." },
    { word: "live", translation: "tinggal", phonetic: "/lɪv/", example: "I live in Denpasar.", exampleTranslation: "Aku tinggal di Denpasar." },
    { word: "speak", translation: "berbicara (bahasa)", phonetic: "/spiːk/", example: "I speak Indonesian and English.", exampleTranslation: "Aku berbicara Bahasa Indonesia dan Bahasa Inggris." },
    { word: "single", translation: "lajang / belum menikah", phonetic: "/ˈsɪŋɡəl/", example: "Are you married or single?", exampleTranslation: "Apakah kamu sudah menikah atau lajang?" },
    { word: "married", translation: "menikah", phonetic: "/ˈmærid/", example: "My parents are married.", exampleTranslation: "Orang tuaku sudah menikah." },
  ],
  examples: [
    { en: "What is your full name?", id: "Siapa nama lengkapmu?" },
    { en: "My name is Diyan Santoso.", id: "Namaku Diyan Santoso." },
    { en: "How old are you? — I’m twenty-eight years old.", id: "Berapa usiamu? — Aku dua puluh delapan tahun." },
    { en: "Where are you from? — I’m from Indonesia.", id: "Kamu dari mana? — Aku dari Indonesia." },
    { en: "Where do you live? — I live in Denpasar, Bali.", id: "Di mana kamu tinggal? — Aku tinggal di Denpasar, Bali." },
    { en: "What do you do? — I’m an IT support technician.", id: "Apa pekerjaanmu? — Aku teknisi IT support." },
    { en: "What is your phone number?", id: "Berapa nomor teleponmu?" },
    { en: "My email is diyan@gmail.com.", id: "Emailku diyan@gmail.com." },
    { en: "I speak Indonesian and a little English.", id: "Aku berbicara Bahasa Indonesia dan sedikit Bahasa Inggris." },
    { en: "My nationality is Indonesian.", id: "Kewarganegaraanku adalah Indonesia." },
  ],
  dialogueTitle: "Registering for an English Course",
  dialogue: [
    { speaker: "Staff", text: "Good morning! What is your name, please?", translation: "Selamat pagi! Siapa nama Anda?" },
    { speaker: "Diyan", text: "Good morning! My name is Diyan Santoso.", translation: "Selamat pagi! Nama saya Diyan Santoso." },
    { speaker: "Staff", text: "How old are you?", translation: "Berapa usia Anda?" },
    { speaker: "Diyan", text: "I’m twenty-eight years old.", translation: "Saya dua puluh delapan tahun." },
    { speaker: "Staff", text: "Where are you from? And where do you live?", translation: "Anda dari mana? Dan di mana Anda tinggal?" },
    { speaker: "Diyan", text: "I’m from Indonesia. I live in Denpasar, Bali.", translation: "Saya dari Indonesia. Saya tinggal di Denpasar, Bali." },
    { speaker: "Staff", text: "What do you do? And what is your phone number?", translation: "Apa pekerjaan Anda? Dan berapa nomor telepon Anda?" },
    { speaker: "Diyan", text: "I’m an IT support technician. My number is 0812-3456-7890.", translation: "Saya teknisi IT support. Nomor saya 0812-3456-7890." },
  ],
  practice: [
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "“Where are you from?” — What is the correct answer?",
      options: ["I’m Indonesian.", "I’m from Indonesian.", "I’m Indonesia.", "I from Indonesia."],
      answer: "I’m Indonesian.",
      explanation: "“I’m Indonesian.” benar (kata sifat). “I’m from Indonesia.” juga benar (nama negara). “From Indonesian” salah.",
    },
    {
      type: "fill",
      instruction: "Lengkapi kalimat dengan kata yang tepat.",
      question: "I’m ___ teacher. (a / an / the)",
      answer: "a",
      explanation: "Pekerjaan memakai “a”: “I’m a teacher.”",
    },
    {
      type: "arrange",
      instruction: "Susun kata-kata ini menjadi pertanyaan yang benar.",
      question: "do / What / you / do",
      answer: "What do you do",
      explanation: "Pertanyaan tentang pekerjaan: “What do you do?”",
    },
    {
      type: "error",
      instruction: "Perbaiki kesalahan pada kalimat berikut.",
      question: "“I am from Indonesian.” — Perbaiki kalimat ini.",
      answer: "I am from Indonesia.",
      explanation: "Setelah “from” memakai nama negara: “Indonesia”, bukan “Indonesian”.",
    },
    {
      type: "translate",
      instruction: "Terjemahkan kalimat ini ke Bahasa Inggris.",
      question: "Aku tinggal di Denpasar.",
      answer: "I live in Denpasar.",
      explanation: "“Aku tinggal di …” = “I live in …”.",
    },
  ],
  summary: [
    "Tanyakan informasi pribadi dengan Wh-questions: What is your name? How old are you? Where are you from? Where do you live? What do you do?",
    "“I’m from …” diikuti nama negara (Indonesia). “I’m …” diikuti kata sifat kebangsaan (Indonesian).",
    "Pekerjaan memakai “a/an”: I’m a teacher, I’m an engineer.",
    "Nomor telepon dibaca digit demi digit; 0 dibaca “oh”. Email memakai “at” (@) dan “dot” (.).",
    "Formulir memakai label: first name, last name, age, nationality, address, occupation.",
  ],
  keyVocabulary: ["address", "phone number", "email", "job", "teacher", "nationality", "live"],
  grammarPoints: [
    "Kata sandang “a/an” wajib sebelum nama pekerjaan tunggal: a teacher, an engineer.",
    "Kata tanya “Where … from?” menanyakan asal; “Where do you live?” menanyakan tempat tinggal — keduanya berbeda.",
  ],
  writingTask:
    "Tulis biodata singkat dirimu dalam Bahasa Inggris (5–6 kalimat): nama lengkap, usia, asal, tempat tinggal, pekerjaan, dan bahasa yang kamu kuasai. Contoh: “My name is Diyan Santoso. I’m twenty-eight years old. I’m from Indonesia. I live in Denpasar. I’m an IT support technician. I speak Indonesian and English.”",
  readingPassage:
    "Hello, my name is Made Wirawan. I am thirty years old. I am from Indonesia, and I live in Badung, Bali. I am a driver. I work in Denpasar. I speak Indonesian and a little English. My phone number is 0813-9876-5432, and my email is made@gmail.com. I am married. My wife is a teacher. We have one child. My child is five years old.",
  readingQuestions: [
    {
      type: "mcq",
      question: "What is Made’s job?",
      options: ["He is a teacher.", "He is a driver.", "He is a doctor.", "He is a student."],
      answer: "He is a driver.",
      explanation: "Teks mengatakan: “I am a driver.”",
    },
    {
      type: "mcq",
      question: "Where does Made live?",
      options: ["In Denpasar", "In Badung", "In Jakarta", "In Surabaya"],
      answer: "In Badung",
      explanation: "Teks mengatakan: “I live in Badung, Bali.” (Ia bekerja di Denpasar, tetapi tinggal di Badung.)",
    },
    {
      type: "truefalse",
      question: "Made speaks Indonesian and a little English.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Teks mengatakan: “I speak Indonesian and a little English.”",
    },
  ],
  listeningText:
    "Good afternoon! Welcome to our language school. My name is Miss Anna. I am your teacher. I am from England. I am thirty-five years old. I live in Denpasar now. I speak English and a little Indonesian. My email is anna@school.com. Please write your name, your age, and your phone number on the form. Thank you!",
  listeningQuestions: [
    {
      type: "mcq",
      question: "Where is Miss Anna from?",
      options: ["Indonesia", "Australia", "England", "America"],
      answer: "England",
      explanation: "Audio mengatakan: “I am from England.”",
    },
    {
      type: "mcq",
      question: "How old is Miss Anna?",
      options: ["Thirty years old", "Thirty-five years old", "Twenty-five years old", "Forty years old"],
      answer: "Thirty-five years old",
      explanation: "Audio mengatakan: “I am thirty-five years old.”",
    },
    {
      type: "truefalse",
      question: "Miss Anna speaks English and a little Indonesian.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Audio mengatakan: “I speak English and a little Indonesian.”",
    },
  ],
  quiz: [
    {
      type: "mcq",
      question: "What is the correct way to ask about someone’s job?",
      options: ["Where are you from?", "What do you do?", "How old are you?", "What is your name?"],
      answer: "What do you do?",
      explanation: "“What do you do?” menanyakan pekerjaan seseorang.",
    },
    {
      type: "mcq",
      question: "Which sentence is correct?",
      options: ["I’m from Indonesian.", "I’m from Indonesia.", "I from Indonesia.", "I’m Indonesia from."],
      answer: "I’m from Indonesia.",
      explanation: "Setelah “from” memakai nama negara: “Indonesia”.",
    },
    {
      type: "mcq",
      question: "How do you say “diyan@gmail.com” in English?",
      options: ["diyan at gmail com", "diyan gmail dot com", "diyan at gmail dot com", "diyan and gmail dot com"],
      answer: "diyan at gmail dot com",
      explanation: "@ dibaca “at” dan titik dibaca “dot”.",
    },
    {
      type: "truefalse",
      question: "“I’m a teacher.” is correct English.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Pekerjaan memakai “a”: “I’m a teacher.”",
    },
    {
      type: "fill",
      question: "Complete the sentence: “What is your phone _____?”",
      answer: "number",
      explanation: "Pertanyaan yang benar: “What is your phone number?”",
    },
    {
      type: "mcq",
      question: "What does “nationality” mean?",
      options: ["Pekerjaan", "Alamat", "Kewarganegaraan", "Usia"],
      answer: "Kewarganegaraan",
      explanation: "“Nationality” berarti “kewarganegaraan”.",
    },
    {
      type: "arrange",
      question: "Arrange the words: live / I / Denpasar / in",
      answer: "I live in Denpasar",
      explanation: "Kalimat yang benar: “I live in Denpasar.”",
    },
    {
      type: "mcq",
      question: "What is the correct answer to “How old are you?”",
      options: ["I’m twenty years.", "I’m twenty years old.", "I’m twenty old.", "I have twenty years."],
      answer: "I’m twenty years old.",
      explanation: "Usia memakai pola “I’m … years old.”",
    },
    {
      type: "truefalse",
      question: "In a phone number, the digit 0 is usually read as “oh”.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Dalam nomor telepon, 0 biasa dibaca “oh”.",
    },
    {
      type: "fill",
      question: "Complete the sentence: “I speak Indonesian and a little _____.”",
      answer: "English",
      explanation: "Kalimat yang benar: “I speak Indonesian and a little English.”",
    },
  ],
};
