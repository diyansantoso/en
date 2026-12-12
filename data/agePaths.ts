// ─── Jalur belajar berdasarkan umur ─────────────────────────────────────────
// Empat jalur: Anak 7–9, Anak 10–12, Remaja 13–17, Dewasa 18+.
// Konten anak adalah data lokal nyata (kosakata, dialog, kuis) yang bisa
// langsung dikerjakan; jalur remaja/dewasa merekomendasikan bab CEFR yang ada.

export type AgePathId = "anak-7-9" | "anak-10-12" | "remaja" | "dewasa";

export interface AgePath {
  id: AgePathId;
  name: string;
  ageLabel: string;
  schoolLabel: string;
  cefrLabel: string;
  tagline: string;
  howLearn: string;
  color: string;
  softBg: string;
  kid: boolean;
}

export const AGE_PATHS: AgePath[] = [
  {
    id: "anak-7-9",
    name: "Anak Ceria",
    ageLabel: "7–9 tahun",
    schoolLabel: "Kelas 1–3 SD",
    cefrLabel: "Pre-A1 – awal A1",
    tagline: "Kata pertama yang menyenangkan: warna, angka, hewan, dan sapaan.",
    howLearn: "Kartu kata besar bergambar, dengarkan bunyinya, lalu main tebak kata. Tanpa grammar, tanpa tekanan.",
    color: "#f59e0b",
    softBg: "#fffbeb",
    kid: true,
  },
  {
    id: "anak-10-12",
    name: "Anak Hebat",
    ageLabel: "10–12 tahun",
    schoolLabel: "Kelas 4–6 SD",
    cefrLabel: "A1 menuju A2",
    tagline: "Dialog pendek dan kalimat sederhana seputar sekolah, keluarga, hewan, dan hobi.",
    howLearn: "Topik dekat dengan dunia anak: kartu kosakata, dialog yang bisa didengarkan, kuis seru, lalu lanjut ke bab A1.",
    color: "#059669",
    softBg: "#ecfdf5",
    kid: true,
  },
  {
    id: "remaja",
    name: "Remaja",
    ageLabel: "13–17 tahun",
    schoolLabel: "SMP – SMA",
    cefrLabel: "A2 – B2",
    tagline: "Grammar mulai serius, teks lebih panjang, siap menghadapi ujian sekolah.",
    howLearn: "Mulai dari A2, naik ke B1 dan B2: teori dwibahasa, latihan, kuis, dan ujian akhir tiap level.",
    color: "#7c3aed",
    softBg: "#f5f3ff",
    kid: false,
  },
  {
    id: "dewasa",
    name: "Dewasa",
    ageLabel: "18 tahun ke atas",
    schoolLabel: "Kuliah, kerja, bisnis",
    cefrLabel: "A1 – C2 penuh",
    tagline: "Jalur lengkap untuk kebutuhan kerja, perjalanan, bisnis, dan sertifikasi.",
    howLearn: "Enam level CEFR A1–C2 dengan audio, speaking, kuis, ujian, dan sertifikat penyelesaian.",
    color: "#142b4a",
    softBg: "#eef3f8",
    kid: false,
  },
];

export function getAgePath(id: string): AgePath | undefined {
  return AGE_PATHS.find((p) => p.id === id);
}

// ─── Konten anak ─────────────────────────────────────────────────────────────

export interface KidWord {
  en: string;
  id: string;
  emoji: string;
  example?: string;
  exampleId?: string;
}

export interface KidDialogLine {
  speaker: string;
  en: string;
  id: string;
}

export interface KidQuizItem {
  question: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface KidTopic {
  id: string;
  title: string;
  titleEn: string;
  emoji: string;
  color: string;
  intro: string;
  words: KidWord[];
  dialog: KidDialogLine[];
  quiz: KidQuizItem[];
  /** Bab A1 terkait yang sudah terbit (bila ada). */
  chapterId?: string;
  chapterLabel?: string;
}

export const KID_TOPICS_10_12: KidTopic[] = [
  {
    id: "sekolah",
    title: "Di Sekolah",
    titleEn: "At School",
    emoji: "🎒",
    color: "#2563eb",
    intro: "Kata-kata yang kamu pakai setiap hari di kelas.",
    chapterId: "a1-13",
    chapterLabel: "Bab A1-13 · Sekolah dan Ruang Kelas",
    words: [
      { en: "teacher", id: "guru", emoji: "🧑‍🏫", example: "My teacher is kind.", exampleId: "Guruku baik hati." },
      { en: "student", id: "murid", emoji: "🧑‍🎓", example: "I am a student.", exampleId: "Aku seorang murid." },
      { en: "book", id: "buku", emoji: "📖", example: "This is my book.", exampleId: "Ini bukuku." },
      { en: "pencil", id: "pensil", emoji: "✏️", example: "I have a pencil.", exampleId: "Aku punya pensil." },
      { en: "bag", id: "tas", emoji: "🎒", example: "My bag is blue.", exampleId: "Tasku berwarna biru." },
      { en: "friend", id: "teman", emoji: "🤝", example: "She is my friend.", exampleId: "Dia temanku." },
      { en: "classroom", id: "ruang kelas", emoji: "🏫", example: "Our classroom is clean.", exampleId: "Ruang kelas kami bersih." },
      { en: "homework", id: "pekerjaan rumah (PR)", emoji: "📝", example: "I do my homework.", exampleId: "Aku mengerjakan PR-ku." },
    ],
    dialog: [
      { speaker: "Sari", en: "Good morning, Budi!", id: "Selamat pagi, Budi!" },
      { speaker: "Budi", en: "Good morning, Sari. How are you?", id: "Selamat pagi, Sari. Apa kabar?" },
      { speaker: "Sari", en: "I am fine, thank you. Is that your new bag?", id: "Aku baik, terima kasih. Itu tas barumu?" },
      { speaker: "Budi", en: "Yes, it is. My mother bought it for me.", id: "Ya. Ibuku membelikannya untukku." },
      { speaker: "Sari", en: "It is very nice. Let's go to the classroom.", id: "Bagus sekali. Ayo ke ruang kelas." },
    ],
    quiz: [
      { question: "Apa arti kata \"teacher\"?", options: ["murid", "guru", "teman", "buku"], answer: 1, explain: "Teacher artinya guru." },
      { question: "Bahasa Inggrisnya \"pensil\" adalah…", options: ["pencil", "bag", "book", "ruler"], answer: 0, explain: "Pensil = pencil." },
      { question: "Lengkapi: \"I ___ a student.\"", options: ["is", "are", "am", "be"], answer: 2, explain: "Untuk I (aku) pasangannya am." },
      { question: "Apa arti \"homework\"?", options: ["tas sekolah", "ruang kelas", "pekerjaan rumah (PR)", "teman"], answer: 2, explain: "Homework artinya PR." },
      { question: "\"My bag is blue\" artinya…", options: ["Tasku baru", "Tasku berwarna biru", "Aku suka tas", "Ini tas biru ibu"], answer: 1, explain: "Blue artinya biru." },
    ],
  },
  {
    id: "keluarga",
    title: "Keluarga dan Teman",
    titleEn: "Family and Friends",
    emoji: "👨‍👩‍👧‍👦",
    color: "#db2777",
    intro: "Ceritakan keluargamu dalam Bahasa Inggris.",
    chapterId: "a1-06",
    chapterLabel: "Bab A1-06 · Keluarga dan Teman",
    words: [
      { en: "father", id: "ayah", emoji: "👨", example: "My father is a teacher.", exampleId: "Ayahku seorang guru." },
      { en: "mother", id: "ibu", emoji: "👩", example: "My mother cooks rice.", exampleId: "Ibuku memasak nasi." },
      { en: "brother", id: "saudara laki-laki", emoji: "👦", example: "I have one brother.", exampleId: "Aku punya satu saudara laki-laki." },
      { en: "sister", id: "saudara perempuan", emoji: "👧", example: "My sister is ten years old.", exampleId: "Saudara perempuanku berumur sepuluh tahun." },
      { en: "grandmother", id: "nenek", emoji: "👵", example: "Grandmother tells a story.", exampleId: "Nenek bercerita." },
      { en: "grandfather", id: "kakek", emoji: "👴", example: "Grandfather drinks tea.", exampleId: "Kakek minum teh." },
      { en: "baby", id: "bayi", emoji: "👶", example: "The baby is sleeping.", exampleId: "Bayinya sedang tidur." },
      { en: "family", id: "keluarga", emoji: "🏠", example: "I love my family.", exampleId: "Aku sayang keluargaku." },
    ],
    dialog: [
      { speaker: "Dina", en: "How many people are in your family?", id: "Ada berapa orang di keluargamu?" },
      { speaker: "Raka", en: "There are five people: my father, my mother, my sister, my baby brother, and me.", id: "Ada lima orang: ayahku, ibuku, saudara perempuanku, adik bayiku, dan aku." },
      { speaker: "Dina", en: "How old is your sister?", id: "Berapa umur saudara perempuanmu?" },
      { speaker: "Raka", en: "She is twelve years old.", id: "Umurnya dua belas tahun." },
    ],
    quiz: [
      { question: "Bahasa Inggrisnya \"ibu\" adalah…", options: ["father", "mother", "sister", "baby"], answer: 1, explain: "Ibu = mother." },
      { question: "Apa arti \"grandfather\"?", options: ["nenek", "ayah", "kakek", "paman"], answer: 2, explain: "Grandfather artinya kakek." },
      { question: "Lengkapi: \"My sister ___ ten years old.\"", options: ["am", "is", "are", "have"], answer: 1, explain: "Untuk she/he pasangannya is." },
      { question: "\"I love my family\" artinya…", options: ["Aku punya keluarga", "Keluargaku besar", "Aku sayang keluargaku", "Ini keluargaku"], answer: 2, explain: "Love artinya sayang/cinta." },
      { question: "Saudara laki-laki dalam Bahasa Inggris adalah…", options: ["sister", "brother", "friend", "cousin"], answer: 1, explain: "Brother = saudara laki-laki." },
    ],
  },
  {
    id: "hewan",
    title: "Hewan Kesayangan",
    titleEn: "Animals",
    emoji: "🐶",
    color: "#ea580c",
    intro: "Nama-nama hewan dan kalimat sederhana tentang mereka.",
    words: [
      { en: "cat", id: "kucing", emoji: "🐱", example: "The cat is small.", exampleId: "Kucing itu kecil." },
      { en: "dog", id: "anjing", emoji: "🐶", example: "My dog can run fast.", exampleId: "Anjingku bisa berlari cepat." },
      { en: "bird", id: "burung", emoji: "🐦", example: "The bird can fly.", exampleId: "Burung itu bisa terbang." },
      { en: "fish", id: "ikan", emoji: "🐟", example: "The fish swims in the water.", exampleId: "Ikan berenang di air." },
      { en: "rabbit", id: "kelinci", emoji: "🐰", example: "The rabbit eats carrots.", exampleId: "Kelinci makan wortel." },
      { en: "elephant", id: "gajah", emoji: "🐘", example: "An elephant is big.", exampleId: "Gajah itu besar." },
      { en: "butterfly", id: "kupu-kupu", emoji: "🦋", example: "The butterfly is beautiful.", exampleId: "Kupu-kupu itu indah." },
      { en: "chicken", id: "ayam", emoji: "🐔", example: "The chicken lays eggs.", exampleId: "Ayam bertelur." },
    ],
    dialog: [
      { speaker: "Putri", en: "Do you have a pet?", id: "Apakah kamu punya hewan peliharaan?" },
      { speaker: "Agus", en: "Yes, I have a cat. Her name is Mimi.", id: "Ya, aku punya kucing. Namanya Mimi." },
      { speaker: "Putri", en: "What colour is Mimi?", id: "Mimi warna apa?" },
      { speaker: "Agus", en: "She is white and orange. She likes fish.", id: "Warnanya putih dan oranye. Dia suka ikan." },
    ],
    quiz: [
      { question: "Apa arti \"rabbit\"?", options: ["kucing", "kelinci", "burung", "ikan"], answer: 1, explain: "Rabbit artinya kelinci." },
      { question: "Bahasa Inggrisnya \"gajah\" adalah…", options: ["elephant", "chicken", "butterfly", "dog"], answer: 0, explain: "Gajah = elephant." },
      { question: "Hewan yang bisa terbang: \"The ___ can fly.\"", options: ["fish", "cat", "bird", "rabbit"], answer: 2, explain: "Bird (burung) bisa terbang." },
      { question: "\"Do you have a pet?\" artinya…", options: ["Kamu suka hewan?", "Apakah kamu punya hewan peliharaan?", "Di mana hewanmu?", "Hewan apa ini?"], answer: 1, explain: "Pet artinya hewan peliharaan." },
      { question: "Apa arti \"beautiful\"?", options: ["besar", "kecil", "cepat", "indah"], answer: 3, explain: "Beautiful artinya indah/cantik." },
    ],
  },
  {
    id: "warna-angka",
    title: "Warna dan Angka",
    titleEn: "Colours and Numbers",
    emoji: "🌈",
    color: "#7c3aed",
    intro: "Sebutkan warna kesukaanmu dan hitung dalam Bahasa Inggris.",
    chapterId: "a1-03",
    chapterLabel: "Bab A1-03 · Angka, Hari dan Waktu",
    words: [
      { en: "red", id: "merah", emoji: "🔴", example: "The apple is red.", exampleId: "Apel itu merah." },
      { en: "blue", id: "biru", emoji: "🔵", example: "The sky is blue.", exampleId: "Langit berwarna biru." },
      { en: "green", id: "hijau", emoji: "🟢", example: "The leaf is green.", exampleId: "Daun itu hijau." },
      { en: "yellow", id: "kuning", emoji: "🟡", example: "The sun is yellow.", exampleId: "Matahari berwarna kuning." },
      { en: "eleven", id: "sebelas", emoji: "1️⃣1️⃣", example: "I am eleven years old.", exampleId: "Umurku sebelas tahun." },
      { en: "twelve", id: "dua belas", emoji: "1️⃣2️⃣", example: "There are twelve months.", exampleId: "Ada dua belas bulan." },
      { en: "twenty", id: "dua puluh", emoji: "2️⃣0️⃣", example: "I have twenty stickers.", exampleId: "Aku punya dua puluh stiker." },
      { en: "favourite", id: "kesukaan / favorit", emoji: "⭐", example: "Blue is my favourite colour.", exampleId: "Biru adalah warna kesukaanku." },
    ],
    dialog: [
      { speaker: "Maya", en: "What is your favourite colour?", id: "Apa warna kesukaanmu?" },
      { speaker: "Eko", en: "My favourite colour is green. And you?", id: "Warna kesukaanku hijau. Kalau kamu?" },
      { speaker: "Maya", en: "I like purple. How many crayons do you have?", id: "Aku suka ungu. Berapa banyak krayonmu?" },
      { speaker: "Eko", en: "I have twenty crayons.", id: "Aku punya dua puluh krayon." },
    ],
    quiz: [
      { question: "Bahasa Inggrisnya \"hijau\" adalah…", options: ["red", "green", "yellow", "blue"], answer: 1, explain: "Hijau = green." },
      { question: "Angka \"eleven\" adalah…", options: ["10", "11", "12", "20"], answer: 1, explain: "Eleven = 11 (sebelas)." },
      { question: "\"What is your favourite colour?\" menanyakan…", options: ["umur", "nama", "warna kesukaan", "alamat"], answer: 2, explain: "Favourite colour = warna kesukaan." },
      { question: "Apa arti \"twenty\"?", options: ["dua", "dua belas", "dua puluh", "dua ratus"], answer: 2, explain: "Twenty = dua puluh." },
      { question: "Lengkapi: \"The sun is ___.\"", options: ["blue", "yellow", "green", "black"], answer: 1, explain: "Matahari berwarna kuning (yellow)." },
    ],
  },
  {
    id: "hobi",
    title: "Hobi dan Bermain",
    titleEn: "Hobbies and Playing",
    emoji: "⚽",
    color: "#059669",
    intro: "Ceritakan kegiatan favoritmu setelah sekolah.",
    chapterId: "a1-17",
    chapterLabel: "Bab A1-17 · Hobi dan Waktu Luang",
    words: [
      { en: "play football", id: "bermain sepak bola", emoji: "⚽", example: "I play football on Sunday.", exampleId: "Aku bermain sepak bola hari Minggu." },
      { en: "draw", id: "menggambar", emoji: "🎨", example: "She likes to draw animals.", exampleId: "Dia suka menggambar hewan." },
      { en: "sing", id: "bernyanyi", emoji: "🎤", example: "We sing a song together.", exampleId: "Kami bernyanyi bersama." },
      { en: "swim", id: "berenang", emoji: "🏊", example: "He can swim very well.", exampleId: "Dia bisa berenang dengan sangat baik." },
      { en: "ride a bicycle", id: "naik sepeda", emoji: "🚲", example: "I ride a bicycle to school.", exampleId: "Aku naik sepeda ke sekolah." },
      { en: "read a story", id: "membaca cerita", emoji: "📚", example: "I read a story before bed.", exampleId: "Aku membaca cerita sebelum tidur." },
      { en: "dance", id: "menari", emoji: "💃", example: "They dance happily.", exampleId: "Mereka menari dengan gembira." },
      { en: "play games", id: "bermain permainan", emoji: "🎲", example: "We play games after school.", exampleId: "Kami bermain setelah sekolah." },
    ],
    dialog: [
      { speaker: "Bima", en: "What is your hobby?", id: "Apa hobimu?" },
      { speaker: "Lala", en: "I like drawing. I draw every day.", id: "Aku suka menggambar. Aku menggambar setiap hari." },
      { speaker: "Bima", en: "Cool! I like playing football with my friends.", id: "Keren! Aku suka bermain sepak bola dengan teman-temanku." },
      { speaker: "Lala", en: "Do you play on Saturday?", id: "Apakah kamu bermain hari Sabtu?" },
      { speaker: "Bima", en: "Yes, every Saturday afternoon.", id: "Ya, setiap Sabtu sore." },
    ],
    quiz: [
      { question: "\"What is your hobby?\" artinya…", options: ["Di mana rumahmu?", "Apa hobimu?", "Berapa umurmu?", "Siapa namamu?"], answer: 1, explain: "Hobby artinya hobi." },
      { question: "Bahasa Inggrisnya \"berenang\" adalah…", options: ["sing", "draw", "swim", "dance"], answer: 2, explain: "Berenang = swim." },
      { question: "Lengkapi: \"I ___ football on Sunday.\"", options: ["plays", "play", "playing", "played"], answer: 1, explain: "Untuk I, kata kerja tanpa -s: play." },
      { question: "Apa arti \"ride a bicycle\"?", options: ["naik sepeda", "membaca cerita", "bermain bola", "bernyanyi"], answer: 0, explain: "Bicycle artinya sepeda." },
      { question: "\"Every day\" artinya…", options: ["kemarin", "besok", "setiap hari", "kadang-kadang"], answer: 2, explain: "Every day = setiap hari." },
    ],
  },
  {
    id: "aktivitas",
    title: "Aktivitasku Sehari-hari",
    titleEn: "My Daily Activities",
    emoji: "🌞",
    color: "#d97706",
    intro: "Dari bangun tidur sampai tidur lagi, dalam Bahasa Inggris.",
    chapterId: "a1-07",
    chapterLabel: "Bab A1-07 · Aktivitas Sehari-hari",
    words: [
      { en: "wake up", id: "bangun tidur", emoji: "⏰", example: "I wake up at five o'clock.", exampleId: "Aku bangun pukul lima." },
      { en: "brush my teeth", id: "menggosok gigi", emoji: "🪥", example: "I brush my teeth twice a day.", exampleId: "Aku menggosok gigi dua kali sehari." },
      { en: "eat breakfast", id: "sarapan", emoji: "🍳", example: "We eat breakfast together.", exampleId: "Kami sarapan bersama." },
      { en: "go to school", id: "pergi ke sekolah", emoji: "🚌", example: "I go to school at six thirty.", exampleId: "Aku pergi ke sekolah pukul enam tiga puluh." },
      { en: "study", id: "belajar", emoji: "📖", example: "I study English every day.", exampleId: "Aku belajar Bahasa Inggris setiap hari." },
      { en: "help my mother", id: "membantu ibu", emoji: "🧹", example: "I help my mother at home.", exampleId: "Aku membantu ibu di rumah." },
      { en: "take a bath", id: "mandi", emoji: "🛁", example: "I take a bath in the evening.", exampleId: "Aku mandi pada sore hari." },
      { en: "go to bed", id: "tidur (pergi tidur)", emoji: "🛏️", example: "I go to bed at nine o'clock.", exampleId: "Aku tidur pukul sembilan." },
    ],
    dialog: [
      { speaker: "Nina", en: "What time do you wake up?", id: "Pukul berapa kamu bangun?" },
      { speaker: "Dedi", en: "I wake up at five o'clock. Then I take a bath and eat breakfast.", id: "Aku bangun pukul lima. Lalu aku mandi dan sarapan." },
      { speaker: "Nina", en: "What do you do after school?", id: "Apa yang kamu lakukan setelah sekolah?" },
      { speaker: "Dedi", en: "I help my mother, then I study and play.", id: "Aku membantu ibu, lalu belajar dan bermain." },
    ],
    quiz: [
      { question: "\"Wake up\" artinya…", options: ["tidur", "bangun tidur", "mandi", "sarapan"], answer: 1, explain: "Wake up = bangun tidur." },
      { question: "Bahasa Inggrisnya \"sarapan\" adalah…", options: ["eat breakfast", "go to bed", "brush my teeth", "study"], answer: 0, explain: "Breakfast artinya sarapan." },
      { question: "\"What time do you wake up?\" menanyakan…", options: ["tempat", "waktu/pukul", "orang", "alasan"], answer: 1, explain: "What time = pukul berapa." },
      { question: "Lengkapi: \"I ___ to school at six thirty.\"", options: ["goes", "go", "going", "gone"], answer: 1, explain: "Untuk I: go (tanpa -es)." },
      { question: "Apa arti \"help my mother\"?", options: ["membantu ibu", "memanggil ibu", "menemani ibu tidur", "mencari ibu"], answer: 0, explain: "Help artinya membantu." },
    ],
  },
];

// ─── Konten anak 7–9 (lebih sederhana) ───────────────────────────────────────

export const KID_TOPICS_7_9: KidTopic[] = [
  {
    id: "warna",
    title: "Warna-Warni",
    titleEn: "Colours",
    emoji: "🌈",
    color: "#f59e0b",
    intro: "Tekan kartunya, dengarkan bunyinya, lalu tirukan dengan suara keras!",
    words: [
      { en: "red", id: "merah", emoji: "🔴" },
      { en: "blue", id: "biru", emoji: "🔵" },
      { en: "green", id: "hijau", emoji: "🟢" },
      { en: "yellow", id: "kuning", emoji: "🟡" },
      { en: "pink", id: "merah muda", emoji: "🩷" },
      { en: "orange", id: "oranye", emoji: "🟠" },
    ],
    dialog: [
      { speaker: "Ibu Guru", en: "What colour is this?", id: "Warna apa ini?" },
      { speaker: "Kamu", en: "It is red!", id: "Warnanya merah!" },
    ],
    quiz: [
      { question: "🔴 Warna ini dalam Bahasa Inggris adalah…", options: ["blue", "red", "green"], answer: 1, explain: "Merah = red." },
      { question: "🔵 Warna ini dalam Bahasa Inggris adalah…", options: ["yellow", "pink", "blue"], answer: 2, explain: "Biru = blue." },
      { question: "Bahasa Inggrisnya \"kuning\" adalah…", options: ["yellow", "green", "orange"], answer: 0, explain: "Kuning = yellow." },
      { question: "🟢 Warna daun adalah…", options: ["red", "green", "blue"], answer: 1, explain: "Hijau = green." },
    ],
  },
  {
    id: "angka",
    title: "Angka 1–10",
    titleEn: "Numbers",
    emoji: "🔢",
    color: "#2563eb",
    intro: "Hitung bersama: one, two, three…",
    words: [
      { en: "one", id: "satu", emoji: "1️⃣" },
      { en: "two", id: "dua", emoji: "2️⃣" },
      { en: "three", id: "tiga", emoji: "3️⃣" },
      { en: "four", id: "empat", emoji: "4️⃣" },
      { en: "five", id: "lima", emoji: "5️⃣" },
      { en: "ten", id: "sepuluh", emoji: "🔟" },
    ],
    dialog: [
      { speaker: "Ibu Guru", en: "How many apples?", id: "Ada berapa apel?" },
      { speaker: "Kamu", en: "Three apples!", id: "Tiga apel!" },
    ],
    quiz: [
      { question: "\"Three\" adalah angka…", options: ["2", "3", "5"], answer: 1, explain: "Three = tiga." },
      { question: "Bahasa Inggrisnya \"lima\" adalah…", options: ["five", "four", "ten"], answer: 0, explain: "Lima = five." },
      { question: "\"One, two, …\" berikutnya adalah…", options: ["five", "ten", "three"], answer: 2, explain: "Setelah two adalah three." },
      { question: "\"Ten\" artinya…", options: ["sepuluh", "satu", "empat"], answer: 0, explain: "Ten = sepuluh." },
    ],
  },
  {
    id: "hewan-kecil",
    title: "Hewan Lucu",
    titleEn: "Cute Animals",
    emoji: "🐱",
    color: "#ea580c",
    intro: "Hewan apa yang paling kamu suka?",
    words: [
      { en: "cat", id: "kucing", emoji: "🐱" },
      { en: "dog", id: "anjing", emoji: "🐶" },
      { en: "bird", id: "burung", emoji: "🐦" },
      { en: "fish", id: "ikan", emoji: "🐟" },
      { en: "duck", id: "bebek", emoji: "🦆" },
      { en: "rabbit", id: "kelinci", emoji: "🐰" },
    ],
    dialog: [
      { speaker: "Ibu Guru", en: "What animal is this?", id: "Hewan apa ini?" },
      { speaker: "Kamu", en: "It is a cat!", id: "Ini kucing!" },
    ],
    quiz: [
      { question: "🐱 Hewan ini dalam Bahasa Inggris adalah…", options: ["dog", "cat", "bird"], answer: 1, explain: "Kucing = cat." },
      { question: "🦆 Hewan ini dalam Bahasa Inggris adalah…", options: ["duck", "fish", "rabbit"], answer: 0, explain: "Bebek = duck." },
      { question: "Bahasa Inggrisnya \"burung\" adalah…", options: ["fish", "bird", "cat"], answer: 1, explain: "Burung = bird." },
      { question: "🐟 Hewan yang berenang adalah…", options: ["rabbit", "dog", "fish"], answer: 2, explain: "Ikan = fish." },
    ],
  },
  {
    id: "sapaan",
    title: "Sapaan Ceria",
    titleEn: "Hello!",
    emoji: "👋",
    color: "#059669",
    intro: "Kata pertama untuk menyapa teman dan guru.",
    words: [
      { en: "hello", id: "halo", emoji: "👋" },
      { en: "good morning", id: "selamat pagi", emoji: "🌅" },
      { en: "thank you", id: "terima kasih", emoji: "🙏" },
      { en: "please", id: "tolong / silakan", emoji: "😊" },
      { en: "goodbye", id: "sampai jumpa", emoji: "👋" },
      { en: "my name is…", id: "nama saya…", emoji: "🏷️" },
    ],
    dialog: [
      { speaker: "Ibu Guru", en: "Good morning! What is your name?", id: "Selamat pagi! Siapa namamu?" },
      { speaker: "Kamu", en: "Good morning! My name is Sari.", id: "Selamat pagi! Nama saya Sari." },
    ],
    quiz: [
      { question: "\"Good morning\" artinya…", options: ["selamat malam", "selamat pagi", "terima kasih"], answer: 1, explain: "Good morning = selamat pagi." },
      { question: "Kalau diberi sesuatu, kita bilang…", options: ["goodbye", "hello", "thank you"], answer: 2, explain: "Thank you = terima kasih." },
      { question: "\"Hello\" artinya…", options: ["halo", "sampai jumpa", "tolong"], answer: 0, explain: "Hello = halo." },
      { question: "Untuk menyebut nama, kita bilang…", options: ["Goodbye!", "My name is…", "Thank you!"], answer: 1, explain: "My name is… = nama saya…" },
    ],
  },
];

// ─── Rekomendasi urutan bab per jalur ────────────────────────────────────────

/** Bab A1 yang paling ramah anak 10–12, urutan belajar yang disarankan. */
export const KID_10_12_CHAPTER_ORDER = [
  "a1-02", "a1-01", "a1-03", "a1-06", "a1-13", "a1-07", "a1-17", "a1-11", "a1-12", "a1-16", "a1-05", "a1-08",
];

/** Bab A1 awal yang cocok didampingi orang tua/guru untuk anak 7–9. */
export const KID_7_9_CHAPTER_ORDER = ["a1-01", "a1-02", "a1-03", "a1-06"];
