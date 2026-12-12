import type { KidsChapter } from "../../lib/types";

/** A1-06 versi anak · Keluarga dan Sahabatku. */
export const kidsChapter: KidsChapter = {
  chapterId: "a1-06",
  titleKid: "Keluarga dan Sahabatku",
  intro:
    "Halo, teman hebat! Di bab ini kamu belajar menyebut ayah, ibu, kakak, adik, kakek, nenek, dan sahabatmu dalam Bahasa Inggris. Kamu juga bisa memperkenalkan mereka kepada teman baru. Yuk, mulai!",
  objectives: [
    "Menyebut anggota keluarga dalam Bahasa Inggris.",
    "Memperkenalkan keluarga dan sahabat dengan kalimat sederhana.",
    "Memakai kata my, his, dan her dengan benar.",
  ],
  theory: [
    {
      heading: "Anggota Keluarga",
      content:
        "Father artinya ayah dan mother artinya ibu. Brother adalah saudara laki-laki, sister adalah saudara perempuan. Bahasa Inggris tidak membedakan kakak dan adik, jadi tambahkan older untuk kakak dan younger untuk adik.",
      bullets: [
        "father — ayah · mother — ibu",
        "older brother — kakak laki-laki · younger sister — adik perempuan",
        "grandfather — kakek · grandmother — nenek",
        "uncle — paman · aunt — bibi · cousin — sepupu",
      ],
    },
    {
      heading: "Kata Milik: my, his, her",
      content:
        "Kata my, his, dan her diletakkan sebelum nama orang atau benda. My artinya milikku. His artinya milik dia laki-laki. Her artinya milik dia perempuan.",
      formula: "my / his / her + orang atau benda — my mother, his brother, her friend",
      bullets: [
        "my father — ayahku",
        "his sister — saudara perempuannya (milik anak laki-laki)",
        "her brother — saudara laki-lakinya (milik anak perempuan)",
      ],
    },
    {
      heading: "Memperkenalkan Keluarga",
      content:
        "Untuk satu orang, katakan This is. Untuk banyak orang, katakan These are. Contohnya, This is my mother dan These are my parents. Parents artinya orang tua, yaitu ayah dan ibu.",
      formula: "This is + my + satu orang · These are + my + banyak orang",
      bullets: [
        "This is my grandfather. — Ini kakekku.",
        "These are my parents. — Ini orang tuaku.",
        "Sinta is my best friend. — Sinta adalah sahabatku.",
      ],
    },
  ],
  commonMistakes: [
    {
      wrong: "This are my mother.",
      correct: "This is my mother.",
      note: "Satu orang memakai is. Banyak orang memakai are.",
    },
    {
      wrong: "Raka and his sister. Nadia and his brother.",
      correct: "Raka and his sister. Nadia and her brother.",
      note: "Milik anak laki-laki memakai his. Milik anak perempuan memakai her.",
    },
  ],
  vocabulary: [
    { word: "father", translation: "ayah", emoji: "👨", example: "My father plays football with me.", exampleTranslation: "Ayahku bermain sepak bola denganku." },
    { word: "mother", translation: "ibu", emoji: "👩", example: "My mother reads a story to me.", exampleTranslation: "Ibuku membacakan cerita untukku." },
    { word: "brother", translation: "saudara laki-laki", emoji: "👦", example: "My brother is twelve years old.", exampleTranslation: "Kakak laki-lakiku berumur dua belas tahun." },
    { word: "sister", translation: "saudara perempuan", emoji: "👧", example: "My sister likes to draw.", exampleTranslation: "Adik perempuanku suka menggambar." },
    { word: "grandfather", translation: "kakek", emoji: "👴", example: "My grandfather tells funny stories.", exampleTranslation: "Kakekku bercerita lucu." },
    { word: "grandmother", translation: "nenek", emoji: "👵", example: "My grandmother makes yummy cakes.", exampleTranslation: "Nenekku membuat kue yang enak." },
    { word: "uncle", translation: "paman", emoji: "🧔", example: "My uncle has a cute cat.", exampleTranslation: "Pamanku punya kucing yang lucu." },
    { word: "aunt", translation: "bibi", emoji: "👩‍🦰", example: "My aunt teaches me to sing.", exampleTranslation: "Bibiku mengajariku bernyanyi." },
    { word: "cousin", translation: "sepupu", emoji: "🧒", example: "Dika is my cousin.", exampleTranslation: "Dika adalah sepupuku." },
    { word: "parents", translation: "orang tua", emoji: "👨‍👩‍👧", example: "My parents are very kind.", exampleTranslation: "Orang tuaku sangat baik." },
    { word: "friend", translation: "teman", emoji: "🤝", example: "Putri is my best friend.", exampleTranslation: "Putri adalah sahabatku." },
    { word: "family", translation: "keluarga", emoji: "🏠", example: "I love my family.", exampleTranslation: "Aku sayang keluargaku." },
  ],
  examples: [
    { en: "This is my mother.", id: "Ini ibuku." },
    { en: "This is my father. He is kind.", id: "Ini ayahku. Dia baik hati." },
    { en: "I have one older brother.", id: "Aku punya satu kakak laki-laki." },
    { en: "I have two younger sisters.", id: "Aku punya dua adik perempuan." },
    { en: "These are my grandparents.", id: "Ini kakek dan nenekku." },
    { en: "Her cousin is in my class.", id: "Sepupunya ada di kelasku." },
    { en: "His aunt has a small dog.", id: "Bibinya punya anjing kecil." },
    { en: "Bima is my best friend at school.", id: "Bima adalah sahabatku di sekolah." },
  ],
  dialogueTitle: "Foto Keluarga Sinta",
  dialogue: [
    { speaker: "Raka", text: "Hi, Sinta! Who is in this photo?", translation: "Hai, Sinta! Siapa saja di foto ini?" },
    { speaker: "Sinta", text: "This is my family. This is my father and this is my mother.", translation: "Ini keluargaku. Ini ayahku dan ini ibuku." },
    { speaker: "Raka", text: "Who is the tall boy?", translation: "Siapa anak laki-laki yang tinggi itu?" },
    { speaker: "Sinta", text: "He is my older brother. His name is Dika.", translation: "Dia kakak laki-lakiku. Namanya Dika." },
    { speaker: "Raka", text: "And who is the little girl?", translation: "Lalu siapa anak perempuan kecil itu?" },
    { speaker: "Sinta", text: "She is my younger sister. Her name is Nadia.", translation: "Dia adik perempuanku. Namanya Nadia." },
    { speaker: "Raka", text: "Your family looks very happy!", translation: "Keluargamu terlihat sangat bahagia!" },
    { speaker: "Sinta", text: "Thank you! I love my family.", translation: "Terima kasih! Aku sayang keluargaku." },
  ],
  practice: [
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "My mother's mother is my ____.",
      options: ["grandmother", "aunt", "sister"],
      answer: "grandmother",
      explanation: "Ibu dari ibuku adalah nenekku, grandmother.",
    },
    {
      type: "fill",
      instruction: "Isi titik-titik dengan my, his, atau her.",
      question: "Nadia has a cat. ____ cat is white.",
      answer: "Her",
      explanation: "Nadia perempuan, jadi miliknya memakai her.",
    },
    {
      type: "arrange",
      instruction: "Susun kata-kata ini menjadi kalimat yang benar.",
      question: "is / my / This / grandfather",
      answer: "This is my grandfather",
      explanation: "Urutan yang benar: This is my grandfather. (Ini kakekku.)",
    },
    {
      type: "mcq",
      instruction: "Pilih jawaban yang benar.",
      question: "These ____ my parents.",
      options: ["is", "are", "am"],
      answer: "are",
      explanation: "Parents itu banyak orang, jadi memakai are.",
    },
    {
      type: "fill",
      instruction: "Isi titik-titik dengan kata keluarga yang tepat.",
      question: "My father's brother is my ____.",
      answer: "uncle",
      explanation: "Saudara laki-laki ayahku adalah pamanku, uncle.",
    },
  ],
  summary: [
    "Father = ayah, mother = ibu, brother = saudara laki-laki, sister = saudara perempuan.",
    "Kakak memakai older dan adik memakai younger.",
    "My = milikku, his = milik anak laki-laki, her = milik anak perempuan.",
    "Satu orang: This is. Banyak orang: These are.",
  ],
  writingTask:
    "Tulis 4 kalimat tentang keluargamu. Contoh: This is my mother. Her name is ... . I have one brother. I love my family.",
  readingPassage:
    "My name is Putri. I live with my parents and my little brother. My father is funny and my mother is kind. My grandmother lives near our house. Every Sunday, we eat lunch at her house. My cousin Bima comes too. We play together in the garden, and I love my big, happy family.",
  readingQuestions: [
    {
      type: "mcq",
      question: "Who does Putri live with?",
      options: ["Her parents and her little brother", "Her uncle and aunt", "Her best friend"],
      answer: "Her parents and her little brother",
      explanation: "Teks berkata: I live with my parents and my little brother.",
    },
    {
      type: "truefalse",
      question: "Putri's grandmother lives far from her house.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Teks berkata nenek Putri tinggal dekat rumah mereka: lives near our house.",
    },
    {
      type: "mcq",
      question: "What do they do every Sunday?",
      options: ["Go to school", "Eat lunch at grandmother's house", "Play football at school"],
      answer: "Eat lunch at grandmother's house",
      explanation: "Teks berkata: Every Sunday, we eat lunch at her house.",
    },
  ],
  listeningText:
    "Hello! I am Bima. This is my family. My father is funny and my mother is kind. I have one older sister. Her name is Sinta. We have a small dog. His name is Milo. Milo is my best friend too!",
  listeningQuestions: [
    {
      type: "mcq",
      question: "How many sisters does Bima have?",
      options: ["One", "Two", "Three"],
      answer: "One",
      explanation: "Audio berkata: I have one older sister.",
    },
    {
      type: "truefalse",
      question: "Bima's sister is younger than Bima.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Sinta adalah kakak Bima: one older sister.",
    },
    {
      type: "mcq",
      question: "What is Milo?",
      options: ["A cat", "A small dog", "A bird"],
      answer: "A small dog",
      explanation: "Audio berkata: We have a small dog. His name is Milo.",
    },
  ],
  quiz: [
    {
      type: "mcq",
      question: "What is 'kakek' in English?",
      options: ["grandfather", "uncle", "cousin"],
      answer: "grandfather",
      explanation: "Kakek dalam Bahasa Inggris adalah grandfather.",
    },
    {
      type: "truefalse",
      question: "'Parents' means father and mother.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Parents artinya orang tua, yaitu ayah dan ibu.",
    },
    {
      type: "fill",
      question: "Dika has a bike. ____ bike is blue. (his / her)",
      answer: "His",
      explanation: "Dika laki-laki, jadi miliknya memakai his.",
    },
    {
      type: "arrange",
      question: "Arrange the words: have / I / sister / one",
      answer: "I have one sister",
      explanation: "Urutan yang benar: I have one sister.",
    },
    {
      type: "mcq",
      question: "My aunt's daughter is my ____.",
      options: ["sister", "cousin", "mother"],
      answer: "cousin",
      explanation: "Anak bibi adalah sepupu, cousin.",
    },
    {
      type: "fill",
      question: "This ____ my best friend, Nadia.",
      answer: "is",
      explanation: "Satu orang memakai is: This is my best friend.",
    },
    {
      type: "truefalse",
      question: "'Younger brother' means adik laki-laki.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Younger artinya lebih muda, jadi younger brother adalah adik laki-laki.",
    },
    {
      type: "arrange",
      question: "Arrange the words: are / These / my / friends",
      answer: "These are my friends",
      explanation: "Urutan yang benar: These are my friends.",
    },
  ],
};
