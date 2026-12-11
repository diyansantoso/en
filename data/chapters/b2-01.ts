import type { Chapter } from "../../lib/types";

/** B2-01 · Advanced Grammar: Sentence Structure Review — bab pembuka level B2 (Upper Intermediate). */
export const chapter: Chapter = {
  id: "b2-01",
  level: "B2",
  number: 1,
  title: "Advanced Grammar: Sentence Structure Review",
  titleId: "Advanced Grammar: Review Struktur Kalimat",
  objectives: [
    "Mengidentifikasi dan membangun empat jenis kalimat: simple, compound, complex, dan compound-complex.",
    "Menggunakan relative clauses (defining dan non-defining) untuk menambahkan informasi secara tepat.",
    "Menghubungkan ide dengan subordinating conjunctions dan linking words tingkat lanjut.",
    "Menulis paragraf dengan variasi struktur kalimat yang seimbang dan natural.",
  ],
  competencies: [
    "Mampu menganalisis struktur kalimat kompleks dalam teks akademik dan bisnis.",
    "Mampu menghindari kesalahan umum seperti run-on sentences, comma splices, dan sentence fragments.",
    "Mampu memilih struktur kalimat yang sesuai dengan register formal dan informal.",
  ],
  estimatedMinutes: 40,
  introductionId:
    "Di level B2, menulis kalimat yang benar saja tidak cukup — kalimatmu harus bervariasi, mengalir, dan tepat sasaran. Satu paragraf yang hanya berisi kalimat pendek terasa kaku; satu kalimat yang terlalu panjang tanpa jeda akan membingungkan pembaca. Dalam bab ini kamu akan me-review seluruh arsitektur kalimat Bahasa Inggris: empat jenis kalimat, relative clauses, dan kata sambung tingkat lanjut — fondasi yang akan kamu pakai di semua bab B2 berikutnya, dari esai argumentatif sampai email bisnis.",
  introductionEn:
    "At B2 level, writing correct sentences is not enough — your sentences must be varied, fluent, and fit for purpose. A paragraph made only of short sentences feels stiff; one overlong sentence without a break confuses the reader. In this lesson, you will review the whole architecture of the English sentence: the four sentence types, relative clauses, and advanced connectors — the foundation you will use in every later B2 chapter, from argumentative essays to business emails.",
  whenToUse:
    "Struktur kalimat tingkat lanjut dipakai setiap kali kamu menulis esai, laporan, atau email formal; saat berdebat dan bernegosiasi; dan saat membaca teks akademik atau berita yang kalimatnya panjang dan berlapis. Penguasaan struktur kalimat juga merupakan salah satu kriteria penilaian utama dalam ujian seperti IELTS dan TOEFL.",
  theory: [
    {
      heading: "The Four Sentence Types",
      content:
        "Setiap kalimat Bahasa Inggris termasuk dalam salah satu dari empat jenis ini. Simple sentence punya satu independent clause: “The economy grew.” Compound sentence menggabungkan dua independent clause dengan coordinating conjunction (and, but, or, so) atau semicolon: “The economy grew, but unemployment remained high.” Complex sentence menggabungkan satu independent clause dengan satu atau lebih dependent clause: “Although the economy grew, unemployment remained high.” Compound-complex sentence menggabungkan keduanya: “Although the economy grew, unemployment remained high, and wages stagnated.” Kuncinya adalah keseimbangan: tulisan yang bagus mencampur keempatnya.",
      formula: "Simple = 1 independent clause · Compound = 2+ independent clauses · Complex = independent + dependent clause(s) · Compound-complex = 2+ independent + 1+ dependent clause",
      bullets: [
        "Simple: “Remote work is now common.”",
        "Compound: “Remote work is now common, so many offices have downsized.”",
        "Complex: “Because remote work is now common, many offices have downsized.”",
        "Compound-complex: “Because remote work is now common, many offices have downsized, and city centres have become quieter.”",
      ],
    },
    {
      heading: "Relative Clauses: Defining and Non-defining",
      content:
        "Relative clause menambahkan informasi tentang kata benda. Defining relative clause (tanpa koma) adalah informasi penting yang menentukan kata benda itu: “The report that you sent yesterday contains an error.” Tanpa klausa itu, kita tidak tahu laporan yang mana. Non-defining relative clause (dengan koma) hanya informasi tambahan: “The report, which you sent yesterday, contains an error.” Di sini kita sudah tahu laporan yang dimaksud. Perhatikan: “that” hanya dipakai untuk defining clauses, sedangkan “which” untuk benda dan “who/whom” untuk orang. Dalam defining clause, relative pronoun bisa dihilangkan bila ia adalah objek: “The report (that) you sent yesterday…”",
      bullets: [
        "Defining: “Students who study regularly perform better.” (tanpa koma, “that” boleh dipakai)",
        "Non-defining: “My manager, who started last month, is very supportive.” (dengan koma)",
        "“Whose” menunjukkan kepemilikan: “The author whose book won the prize will speak tonight.”",
        "“Where/when” untuk tempat/waktu: “This is the office where I work.”",
      ],
    },
    {
      heading: "Subordinating Conjunctions and Linking Words",
      content:
        "Subordinating conjunctions menghubungkan dependent clause dengan main clause dan menunjukkan hubungan makna: sebab (because, since, as), konsesi (although, despite the fact that, whereas), tujuan (so that, in order to), syarat (if, unless, provided that), dan waktu (while, whenever, as soon as). Linking words tingkat lanjut seperti however, moreover, consequently, nevertheless, dan in contrast dipakai di awal kalimat (diikuti koma) untuk menghubungkan antar kalimat dalam paragraf.",
      bullets: [
        "Cause: “Since the costs had risen, the company raised its prices.”",
        "Concession: “Although the plan was risky, the board approved it.”",
        "Contrast: “The policy worked in cities. In contrast, rural areas saw little change.”",
        "Result: “Demand surged. Consequently, delivery times doubled.”",
      ],
    },
    {
      heading: "Common Sentence Errors: Run-ons, Comma Splices, Fragments",
      content:
        "Tiga kesalahan struktur yang paling sering muncul di level ini: run-on sentence (dua kalimat digabung tanpa tanda baca atau kata sambung), comma splice (dua independent clause hanya dipisah koma), dan sentence fragment (kelompok kata tanpa subjek atau kata kerja lengkap). Ketiganya membuat tulisan terasa tidak profesional. Perbaikannya: pisahkan dengan titik, gabungkan dengan conjunction, atau ubah salah satu menjadi dependent clause.",
      formula: "Run-on ✗ “Sales rose profits fell.” → ✓ “Sales rose, and profits fell.” / “Sales rose; profits fell.” / “As sales rose, profits fell.”",
      bullets: [
        "Comma splice ✗ “The meeting ended, everyone left.” → ✓ “The meeting ended, and everyone left.”",
        "Fragment ✗ “Because the deadline was too tight.” → ✓ “The project failed because the deadline was too tight.”",
        "Hindari “and” di awal kalimat dalam tulisan formal; gunakan “In addition” atau “Furthermore”.",
      ],
    },
  ],
  commonMistakes: [
    {
      wrong: "The report, that you sent yesterday, is incomplete.",
      correct: "The report that you sent yesterday is incomplete. / The report, which you sent yesterday, is incomplete.",
      note: "“That” tidak pernah dipakai dalam non-defining clause (dengan koma). Pilih salah satu: defining dengan “that” tanpa koma, atau non-defining dengan “which” berkoma.",
    },
    {
      wrong: "The team was tired, they continued working.",
      correct: "The team was tired, but they continued working. / The team was tired; they continued working.",
      note: "Dua independent clause tidak boleh hanya dipisah koma (comma splice). Tambahkan conjunction atau ganti koma dengan titik koma.",
    },
    {
      wrong: "Although it was raining. We went for a walk.",
      correct: "Although it was raining, we went for a walk.",
      note: "“Although it was raining” adalah dependent clause (fragment) — ia harus menempel pada main clause dalam satu kalimat.",
    },
    {
      wrong: "The manager which approved the budget is on leave.",
      correct: "The manager who approved the budget is on leave.",
      note: "Untuk orang, gunakan “who”, bukan “which”. “Which” hanya untuk benda dan hewan.",
    },
  ],
  vocabulary: [
    { word: "clause", translation: "klausa", phonetic: "/klɔːz/", example: "A complex sentence contains at least two clauses.", exampleTranslation: "Kalimat kompleks mengandung setidaknya dua klausa." },
    { word: "conjunction", translation: "kata sambung", phonetic: "/kənˈdʒʌŋkʃn/", example: "“Although” and “because” are subordinating conjunctions.", exampleTranslation: "“Although” dan “because” adalah kata sambung subordinatif." },
    { word: "consequently", translation: "akibatnya / oleh karena itu", phonetic: "/ˈkɒnsɪkwəntli/", example: "Costs rose sharply. Consequently, prices had to increase.", exampleTranslation: "Biaya naik tajam. Akibatnya, harga harus dinaikkan." },
    { word: "nevertheless", translation: "meskipun demikian", phonetic: "/ˌnevəðəˈles/", example: "The data was incomplete; nevertheless, the conclusions were clear.", exampleTranslation: "Datanya tidak lengkap; meskipun demikian, kesimpulannya jelas." },
    { word: "whereas", translation: "sedangkan", phonetic: "/weərˈæz/", example: "City offices expanded, whereas rural branches closed.", exampleTranslation: "Kantor di kota berkembang, sedangkan cabang di pedesaan tutup." },
    { word: "stagnate", translation: "mandek / tidak berkembang", phonetic: "/stæɡˈneɪt/", example: "Wages have stagnated for a decade.", exampleTranslation: "Upah telah mandek selama satu dekade." },
    { word: "downsize", translation: "mengurangi ukuran/skala", phonetic: "/ˈdaʊnsaɪz/", example: "Many companies downsized their offices after the pandemic.", exampleTranslation: "Banyak perusahaan mengurangi ukuran kantor mereka setelah pandemi." },
    { word: "coherent", translation: "koheren / runtut", phonetic: "/kəʊˈhɪərənt/", example: "A good essay is coherent and easy to follow.", exampleTranslation: "Esai yang baik koheren dan mudah diikuti." },
    { word: "concise", translation: "ringkas dan padat", phonetic: "/kənˈsaɪs/", example: "Business emails should be clear and concise.", exampleTranslation: "Email bisnis harus jelas dan ringkas." },
    { word: "ambiguous", translation: "ambigu / bermakna ganda", phonetic: "/æmˈbɪɡjuəs/", example: "The wording of the contract was ambiguous.", exampleTranslation: "Rumusan kontrak itu ambigu." },
    { word: "fragment", translation: "fragmen (kalimat tidak lengkap)", phonetic: "/ˈfræɡmənt/", example: "“Because it rained” is a sentence fragment.", exampleTranslation: "“Because it rained” adalah fragmen kalimat." },
    { word: "run-on sentence", translation: "kalimat beruntun (tanpa pemisah)", phonetic: "/ˈrʌn ɒn ˈsentəns/", example: "A run-on sentence joins two ideas without punctuation.", exampleTranslation: "Kalimat beruntun menggabungkan dua gagasan tanpa tanda baca." },
    { word: "comma splice", translation: "kesalahan koma (menggabung dua kalimat)", phonetic: "/ˈkɒmə splaɪs/", example: "A comma splice joins two independent clauses with only a comma.", exampleTranslation: "Comma splice menggabungkan dua klausa independen hanya dengan koma." },
    { word: "register", translation: "register (tingkat formalitas bahasa)", phonetic: "/ˈredʒɪstər/", example: "Academic writing requires a formal register.", exampleTranslation: "Tulisan akademik membutuhkan register formal." },
    { word: "in contrast", translation: "sebaliknya", phonetic: "/ɪn ˈkɒntrɑːst/", example: "Online sales grew. In contrast, high-street shops struggled.", exampleTranslation: "Penjualan daring tumbuh. Sebaliknya, toko-toko di pusat kota kesulitan." },
  ],
  examples: [
    { en: "Although the budget was tight, the project finished on time.", id: "Meskipun anggarannya ketat, proyek itu selesai tepat waktu." },
    { en: "The report that you sent yesterday contains several errors.", id: "Laporan yang kamu kirim kemarin mengandung beberapa kesalahan." },
    { en: "My manager, who started last month, is very supportive.", id: "Manajerku, yang mulai bekerja bulan lalu, sangat mendukung." },
    { en: "Sales rose sharply; consequently, the company hired more staff.", id: "Penjualan naik tajam; akibatnya, perusahaan mempekerjakan lebih banyak staf." },
    { en: "Because demand was high, prices increased, and customers complained.", id: "Karena permintaan tinggi, harga naik, dan pelanggan mengeluh." },
    { en: "The policy worked well in cities, whereas rural areas saw little change.", id: "Kebijakan itu bekerja baik di kota, sedangkan daerah pedesaan hampir tidak berubah." },
    { en: "This is the office where the design team works.", id: "Ini adalah kantor tempat tim desain bekerja." },
    { en: "The author whose book won the award will give a talk tonight.", id: "Penulis yang bukunya memenangkan penghargaan itu akan memberi ceramah malam ini." },
    { en: "A good essay is not only correct; it is also coherent and concise.", id: "Esai yang baik tidak hanya benar; tetapi juga koheren dan ringkas." },
    { en: "While some people prefer working from home, others miss the office.", id: "Sementara sebagian orang lebih suka bekerja dari rumah, yang lain merindukan kantor." },
  ],
  dialogueTitle: "In a Meeting — Discussing the Quarterly Results",
  dialogue: [
    { speaker: "Sarah (Manager)", text: "The figures that arrived this morning show a clear improvement. Sales rose by twelve per cent, although costs also increased.", translation: "Angka-angka yang tiba pagi ini menunjukkan perbaikan yang jelas. Penjualan naik dua belas persen, meskipun biaya juga meningkat." },
    { speaker: "Tom", text: "That is encouraging. However, the region where we expected the strongest growth performed below target.", translation: "Itu menggembirakan. Namun, wilayah yang kami harapkan tumbuh paling kuat justru di bawah target." },
    { speaker: "Sarah", text: "True. Whereas the northern branches exceeded their targets, the southern ones struggled with staffing.", translation: "Benar. Sedangkan cabang utara melampaui target mereka, cabang selatan kesulitan dengan staf." },
    { speaker: "Lina", text: "The staffing problem, which we discussed last month, is still unresolved. We need to act before the next quarter.", translation: "Masalah staf, yang kita bahas bulan lalu, masih belum terselesaikan. Kita perlu bertindak sebelum kuartal berikutnya." },
    { speaker: "Tom", text: "I agree. If we hire two more supervisors, the workload will become manageable, and morale should improve.", translation: "Aku setuju. Jika kita mempekerjakan dua supervisor lagi, beban kerja akan menjadi terkendali, dan moral seharusnya membaik." },
    { speaker: "Sarah", text: "Let us prepare a proposal. Once the board approves it, we can start recruiting immediately.", translation: "Mari kita siapkan proposal. Setelah dewan menyetujuinya, kita bisa langsung mulai merekrut." },
    { speaker: "Lina", text: "Good. I will draft it this week, provided that HR confirms the salary bands.", translation: "Bagus. Aku akan menyusun drafnya minggu ini, asalkan HR mengonfirmasi rentang gaji." },
    { speaker: "Sarah", text: "Excellent. A concise, well-structured proposal will make approval much more likely.", translation: "Bagus sekali. Proposal yang ringkas dan terstruktur baik akan membuat persetujuan jauh lebih mungkin." },
  ],
  practice: [
    {
      type: "mcq",
      instruction: "Pilih jenis kalimat yang tepat.",
      question: "What type of sentence is this? “Although it rained, we went for a walk.”",
      options: ["Simple", "Compound", "Complex", "Compound-complex"],
      answer: "Complex",
      explanation: "Satu independent clause (“we went for a walk”) + satu dependent clause (“Although it rained”) = complex sentence.",
    },
    {
      type: "fill",
      instruction: "Lengkapi kalimat dengan relative pronoun yang tepat.",
      question: "The engineer ___ designed the bridge won an international award.",
      answer: "who",
      explanation: "Untuk orang, relative pronoun-nya “who”. “Which” hanya untuk benda.",
    },
    {
      type: "arrange",
      instruction: "Susun kata-kata ini menjadi kalimat yang benar.",
      question: "rose / sales / consequently / staff / hired / more / the company",
      answer: "Sales rose consequently the company hired more staff",
      explanation: "“Consequently” menghubungkan dua gagasan: kenaikan penjualan dan perekrutan staf. Dalam tulisan formal, pisahkan dengan titik koma atau titik.",
    },
    {
      type: "error",
      instruction: "Perbaiki kesalahan struktur pada kalimat ini.",
      question: "The report was late, the manager was angry.",
      answer: "The report was late, and the manager was angry.",
      explanation: "Ini comma splice: dua independent clause hanya dipisah koma. Tambahkan “and” atau ganti koma dengan titik koma.",
    },
    {
      type: "translate",
      instruction: "Terjemahkan kalimat ini ke Bahasa Inggris.",
      question: "Meskipun hujan, kami tetap pergi berjalan-jalan.",
      answer: "Although it was raining, we went for a walk.",
      explanation: "“Meskipun” = although + dependent clause, lalu koma, lalu main clause.",
    },
  ],
  summary: [
    "Empat jenis kalimat: simple (1 independent clause), compound (2+ independent), complex (independent + dependent), compound-complex (keduanya).",
    "Defining relative clause tanpa koma dan menentukan kata benda; non-defining berkoma dan hanya informasi tambahan — “that” tidak pernah dipakai dalam non-defining.",
    "Subordinating conjunctions (although, because, whereas, provided that) menunjukkan hubungan makna antar klausa.",
    "Hindari run-on sentences, comma splices, dan sentence fragments dalam tulisan formal.",
    "Tulisan yang bagus mencampur keempat jenis kalimat dan memakai linking words (however, consequently, in contrast, nevertheless) dengan tepat.",
  ],
  keyVocabulary: ["clause", "conjunction", "consequently", "nevertheless", "whereas", "coherent", "concise"],
  grammarPoints: [
    "Empat jenis kalimat berdasarkan jumlah dan jenis klausa: simple, compound, complex, compound-complex.",
    "Relative clauses: defining vs non-defining, pemilihan who/which/that/whose/where, dan penghilangan relative pronoun sebagai objek.",
  ],
  writingTask:
    "Tulis sebuah paragraf (120–150 kata) tentang keuntungan dan kerugian bekerja dari rumah. Gunakan minimal satu kalimat dari masing-masing jenis: simple, compound, complex, dan compound-complex. Sertakan satu defining relative clause dan satu linking word (however, consequently, atau in contrast). Periksa kembali tulisanmu: tidak boleh ada run-on sentence, comma splice, atau fragment.",
  readingPassage:
    "Remote work, which became widespread during the pandemic, has transformed the modern office. Companies that once insisted on daily attendance now offer flexible arrangements, and employees who value autonomy have welcomed the change. Although productivity has remained stable in many sectors, managers worry about collaboration. Whereas junior staff often need guidance, experienced employees tend to thrive independently. The evidence, however, is mixed. Some studies show that remote workers are more focused; others suggest that innovation suffers when colleagues rarely meet in person. Consequently, a growing number of firms have adopted a hybrid model, which combines office days with home working. The challenge now is to design policies that are both flexible and coherent — policies that support wellbeing without sacrificing teamwork.",
  readingQuestions: [
    {
      type: "mcq",
      question: "What does the passage say about junior staff?",
      options: ["They thrive independently.", "They often need guidance.", "They prefer the office.", "They are more productive at home."],
      answer: "They often need guidance.",
      explanation: "Teks mengatakan: “Whereas junior staff often need guidance, experienced employees tend to thrive independently.”",
    },
    {
      type: "mcq",
      question: "According to the passage, what model have many firms adopted?",
      options: ["Fully remote work", "A hybrid model", "Daily office attendance", "A four-day week"],
      answer: "A hybrid model",
      explanation: "Teks mengatakan: “a growing number of firms have adopted a hybrid model, which combines office days with home working.”",
    },
    {
      type: "truefalse",
      question: "The passage says the evidence about remote work is clear and consistent.",
      options: ["True", "False"],
      answer: "False",
      explanation: "Teks mengatakan: “The evidence, however, is mixed.”",
    },
  ],
  listeningText:
    "Good afternoon. Today I want to talk about sentence variety, which is one of the simplest ways to improve your writing. Many learners write only short, simple sentences. Although these sentences are correct, the result feels flat. On the other hand, some writers produce very long sentences that confuse the reader. The solution is balance. Combine short sentences with longer, complex ones. Use linking words such as however and consequently to guide your reader. Remember: a paragraph that mixes sentence types is easier to read — and far more persuasive.",
  listeningQuestions: [
    {
      type: "mcq",
      question: "According to the speaker, what is the problem with writing only short sentences?",
      options: ["They are incorrect.", "The result feels flat.", "They confuse the reader.", "They are too formal."],
      answer: "The result feels flat.",
      explanation: "Audio mengatakan: “Although these sentences are correct, the result feels flat.”",
    },
    {
      type: "mcq",
      question: "What does the speaker recommend?",
      options: ["Writing only complex sentences", "Avoiding linking words", "Balancing short and long sentences", "Writing shorter paragraphs"],
      answer: "Balancing short and long sentences",
      explanation: "Audio mengatakan: “Combine short sentences with longer, complex ones.”",
    },
    {
      type: "truefalse",
      question: "The speaker says linking words help guide the reader.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Audio mengatakan: “Use linking words such as however and consequently to guide your reader.”",
    },
  ],
  quiz: [
    {
      type: "mcq",
      question: "Which sentence is a compound-complex sentence?",
      options: [
        "The team worked late.",
        "The team worked late, and the report was finished.",
        "Because the team worked late, the report was finished.",
        "Because the team worked late, the report was finished, and the client was pleased.",
      ],
      answer: "Because the team worked late, the report was finished, and the client was pleased.",
      explanation: "Dua independent clause + satu dependent clause = compound-complex.",
    },
    {
      type: "mcq",
      question: "Choose the correct relative pronoun: “The scientist ___ discovered the vaccine received a Nobel Prize.”",
      options: ["which", "who", "whose", "where"],
      answer: "who",
      explanation: "“The scientist” adalah orang → “who”.",
    },
    {
      type: "truefalse",
      question: "“The book, that I bought yesterday, is excellent.” is correct.",
      options: ["True", "False"],
      answer: "False",
      explanation: "“That” tidak boleh dipakai dalam non-defining clause (berkoma). Gunakan “which” atau hapus koma dan pakai “that”.",
    },
    {
      type: "fill",
      question: "Complete the sentence with a suitable linking word: “Costs rose sharply. ___, the company raised its prices.”",
      answer: "Consequently",
      explanation: "“Consequently” menunjukkan akibat: biaya naik, maka harga dinaikkan.",
    },
    {
      type: "mcq",
      question: "Which sentence contains a comma splice?",
      options: [
        "The meeting ended, and everyone left.",
        "The meeting ended; everyone left.",
        "The meeting ended, everyone left.",
        "When the meeting ended, everyone left.",
      ],
      answer: "The meeting ended, everyone left.",
      explanation: "Dua independent clause hanya dipisah koma = comma splice.",
    },
    {
      type: "arrange",
      question: "Arrange the words into a correct sentence: raining / although / was / it / went / we / out",
      answer: "Although it was raining we went out",
      explanation: "Dependent clause “Although it was raining” + main clause “we went out”.",
    },
    {
      type: "mcq",
      question: "Which word is a subordinating conjunction?",
      options: ["and", "but", "although", "so"],
      answer: "although",
      explanation: "“Although” memperkenalkan dependent clause; and/but/so adalah coordinating conjunctions.",
    },
    {
      type: "fill",
      question: "Complete the sentence: “The office ___ I work is in the city centre.”",
      answer: "where",
      explanation: "“Where” dipakai untuk tempat dalam relative clause.",
    },
    {
      type: "truefalse",
      question: "In a defining relative clause, the relative pronoun can be omitted when it is the object.",
      options: ["True", "False"],
      answer: "True",
      explanation: "Contoh: “The report (that) you sent yesterday…” — “that” sebagai objek boleh dihilangkan.",
    },
    {
      type: "mcq",
      question: "Which sentence is a fragment?",
      options: [
        "Because the deadline was too tight, the project failed.",
        "The project failed because the deadline was too tight.",
        "Because the deadline was too tight.",
        "The deadline was too tight, so the project failed.",
      ],
      answer: "Because the deadline was too tight.",
      explanation: "Hanya dependent clause tanpa main clause = fragment.",
    },
  ],
};
