/**
 * Bank kalimat percakapan harian English Mastery.
 *
 * 14 tema x 15 kalimat = 210 kalimat yang benar-benar sering dipakai
 * dalam percakapan sehari-hari (level A1/A2).
 *
 * Data mentah ditulis sebagai tuple ringkas:
 *   [en, idn, type, level, context, replyEn?, replyIdn?]
 * lalu dipetakan menjadi DailySentence dengan id slug stabil yang
 * diturunkan dari kalimat bahasa Inggrisnya.
 */

export type SentenceType = "Pertanyaan" | "Jawaban" | "Pernyataan" | "Ungkapan";

export interface DailySentence {
  id: string;
  en: string;
  idn: string;
  type: SentenceType;
  level: "A1" | "A2";
  context: string;
  replyEn?: string;
  replyIdn?: string;
  themeId: string;
  themeName: string;
  /** Urutan kalimat di dalam temanya, mulai dari 1. */
  order: number;
}

export interface SentenceTheme {
  id: string;
  name: string;
  emoji: string;
  sentences: DailySentence[];
}

/** Tuple mentah: [en, idn, type, level, context, replyEn?, replyIdn?] */
type RawSentence = [
  en: string,
  idn: string,
  type: SentenceType,
  level: "A1" | "A2",
  context: string,
  replyEn?: string,
  replyIdn?: string,
];

interface RawTheme {
  id: string;
  name: string;
  emoji: string;
  rows: RawSentence[];
}

const RAW_THEMES: RawTheme[] = [
  {
    id: "sapaan-perkenalan",
    name: "Sapaan & Perkenalan",
    emoji: "👋",
    rows: [
      ["Good morning!", "Selamat pagi!", "Ungkapan", "A1", "Sapaan di pagi hari, sampai sekitar tengah hari."],
      ["Hi, I'm Rina. Nice to meet you.", "Hai, saya Rina. Senang bertemu denganmu.", "Pernyataan", "A1", "Memperkenalkan diri saat pertama bertemu."],
      ["What's your name?", "Siapa namamu?", "Pertanyaan", "A1", "Menanyakan nama orang yang baru dikenal.", "My name's Rina.", "Nama saya Rina."],
      ["Where are you from?", "Kamu berasal dari mana?", "Pertanyaan", "A1", "Menanyakan asal daerah atau negara seseorang.", "I'm from Indonesia.", "Saya dari Indonesia."],
      ["I'm from Bali, Indonesia.", "Saya dari Bali, Indonesia.", "Jawaban", "A1", "Menjawab pertanyaan tentang asal daerah.", "Nice! I've always wanted to go there.", "Wah, seru! Saya selalu ingin pergi ke sana."],
      ["Nice to meet you too.", "Senang bertemu denganmu juga.", "Jawaban", "A1", "Membalas sapaan perkenalan dari orang lain."],
      ["This is my friend, Budi.", "Ini teman saya, Budi.", "Pernyataan", "A1", "Memperkenalkan teman kepada orang lain."],
      ["Long time no see!", "Lama tidak bertemu!", "Ungkapan", "A1", "Menyapa teman lama yang baru bertemu lagi."],
      ["How have you been?", "Apa kabarmu selama ini?", "Pertanyaan", "A2", "Menanyakan kabar teman yang lama tidak bertemu.", "I've been good, thanks. How about you?", "Saya baik-baik saja, terima kasih. Kamu bagaimana?"],
      ["See you later!", "Sampai jumpa nanti!", "Ungkapan", "A1", "Berpamitan dengan orang yang akan ditemui lagi."],
      ["Have a nice day!", "Semoga harimu menyenangkan!", "Ungkapan", "A1", "Ucapan perpisahan yang ramah di siang hari."],
      ["Good night, sleep well.", "Selamat malam, tidur yang nyenyak.", "Ungkapan", "A1", "Berpamitan sebelum tidur atau di malam hari."],
      ["Welcome to our home.", "Selamat datang di rumah kami.", "Ungkapan", "A1", "Menyambut tamu yang datang ke rumah."],
      ["Are you new here?", "Apakah kamu baru di sini?", "Pertanyaan", "A1", "Menanyakan apakah seseorang baru di tempat ini.", "Yes, I just moved here last week.", "Ya, saya baru pindah ke sini minggu lalu."],
      ["Let me introduce myself.", "Izinkan saya memperkenalkan diri.", "Pernyataan", "A2", "Membuka perkenalan diri, misalnya di depan kelas atau rapat."],
    ],
  },
  {
    id: "bertanya-kabar",
    name: "Bertanya Kabar",
    emoji: "😊",
    rows: [
      ["How are you today?", "Bagaimana kabarmu hari ini?", "Pertanyaan", "A1", "Menanyakan kabar seseorang hari ini.", "I'm doing well, thanks.", "Saya baik-baik saja, terima kasih."],
      ["I'm fine, thank you.", "Saya baik-baik saja, terima kasih.", "Jawaban", "A1", "Menjawab pertanyaan tentang kabar."],
      ["Not bad, thanks. How about you?", "Lumayan, terima kasih. Kamu bagaimana?", "Jawaban", "A1", "Menjawab kabar sekaligus balik bertanya.", "I'm good too, thanks.", "Saya juga baik, terima kasih."],
      ["How's your family?", "Bagaimana kabar keluargamu?", "Pertanyaan", "A1", "Menanyakan kabar keluarga lawan bicara.", "They're all doing well, thank you.", "Mereka semua baik-baik saja, terima kasih."],
      ["How was your weekend?", "Bagaimana akhir pekanmu?", "Pertanyaan", "A2", "Basa-basi di awal minggu tentang akhir pekan.", "It was great. We went to the beach.", "Seru sekali. Kami pergi ke pantai."],
      ["Did you sleep well last night?", "Apakah kamu tidur nyenyak tadi malam?", "Pertanyaan", "A2", "Menanyakan kualitas tidur seseorang.", "Yes, I slept really well.", "Ya, saya tidur sangat nyenyak."],
      ["You look tired. Are you okay?", "Kamu terlihat lelah. Kamu tidak apa-apa?", "Pertanyaan", "A2", "Menunjukkan perhatian saat seseorang tampak lelah.", "I'm just a bit tired, but I'm okay.", "Saya hanya agak lelah, tapi tidak apa-apa."],
      ["I'm feeling much better now.", "Saya merasa jauh lebih baik sekarang.", "Jawaban", "A2", "Memberi tahu bahwa kondisi sudah membaik."],
      ["How's work going?", "Bagaimana pekerjaanmu?", "Pertanyaan", "A2", "Menanyakan kabar pekerjaan seseorang.", "Busy, but good.", "Sibuk, tapi baik."],
      ["Everything's going well, thanks.", "Semuanya berjalan lancar, terima kasih.", "Jawaban", "A2", "Menjawab pertanyaan kabar secara umum."],
      ["What's new with you?", "Ada kabar baru apa?", "Pertanyaan", "A2", "Menanyakan kabar terbaru dari seseorang.", "Not much, just the usual.", "Tidak banyak, seperti biasa saja."],
      ["Same as always.", "Sama seperti biasanya.", "Jawaban", "A1", "Menjawab bahwa tidak ada kabar baru."],
      ["How are the kids?", "Bagaimana kabar anak-anak?", "Pertanyaan", "A1", "Menanyakan kabar anak lawan bicara.", "They're great, thanks for asking.", "Mereka baik-baik saja, terima kasih sudah bertanya."],
      ["I hope you're doing well.", "Semoga kamu baik-baik saja.", "Ungkapan", "A2", "Ucapan harapan baik, sering di awal pesan."],
      ["Take care of yourself.", "Jaga dirimu baik-baik.", "Ungkapan", "A1", "Berpamitan sambil menunjukkan perhatian."],
    ],
  },
  {
    id: "permintaan-maaf-terima-kasih",
    name: "Permintaan Maaf & Terima Kasih",
    emoji: "🙏",
    rows: [
      ["Thank you so much.", "Terima kasih banyak.", "Ungkapan", "A1", "Mengucapkan terima kasih dengan tulus."],
      ["You're welcome.", "Sama-sama.", "Jawaban", "A1", "Membalas ucapan terima kasih."],
      ["No problem at all.", "Tidak masalah sama sekali.", "Jawaban", "A1", "Membalas terima kasih atau permintaan maaf dengan santai."],
      ["I'm really sorry.", "Saya benar-benar minta maaf.", "Ungkapan", "A1", "Meminta maaf dengan sungguh-sungguh."],
      ["Sorry I'm late.", "Maaf saya terlambat.", "Ungkapan", "A1", "Meminta maaf karena datang terlambat.", "No worries, I just got here too.", "Tidak apa-apa, saya juga baru sampai."],
      ["Excuse me, is this seat taken?", "Permisi, apakah kursi ini sudah ada yang menempati?", "Pertanyaan", "A2", "Bertanya sopan sebelum duduk di kursi kosong.", "No, go ahead.", "Tidak, silakan duduk."],
      ["I apologize for the mistake.", "Saya minta maaf atas kesalahan itu.", "Pernyataan", "A2", "Meminta maaf secara lebih formal, misalnya di tempat kerja."],
      ["It's okay, don't worry about it.", "Tidak apa-apa, jangan khawatirkan itu.", "Jawaban", "A2", "Menenangkan orang yang meminta maaf."],
      ["Thanks for your help.", "Terima kasih atas bantuanmu.", "Ungkapan", "A1", "Berterima kasih setelah dibantu seseorang."],
      ["I really appreciate it.", "Saya sangat menghargainya.", "Pernyataan", "A2", "Menunjukkan rasa terima kasih yang mendalam."],
      ["Sorry, I didn't mean to do that.", "Maaf, saya tidak bermaksud melakukannya.", "Pernyataan", "A2", "Meminta maaf atas perbuatan yang tidak disengaja."],
      ["Did I hurt you?", "Apakah saya menyakitimu?", "Pertanyaan", "A1", "Bertanya setelah tidak sengaja menabrak atau menyenggol orang.", "No, I'm fine. Thanks.", "Tidak, saya tidak apa-apa. Terima kasih."],
      ["That's very kind of you.", "Anda sangat baik.", "Pernyataan", "A2", "Berterima kasih atas kebaikan seseorang."],
      ["Sorry to bother you.", "Maaf mengganggu Anda.", "Ungkapan", "A2", "Memulai pertanyaan dengan sopan agar tidak mengganggu.", "Not at all. What can I do for you?", "Tidak mengganggu sama sekali. Ada yang bisa saya bantu?"],
      ["Thanks for coming.", "Terima kasih sudah datang.", "Ungkapan", "A1", "Berterima kasih kepada tamu yang hadir."],
    ],
  },
  {
    id: "minta-tolong",
    name: "Minta Tolong",
    emoji: "🤝",
    rows: [
      ["Could you help me, please?", "Bisakah Anda membantu saya?", "Pertanyaan", "A1", "Meminta bantuan dengan sopan.", "Sure, what do you need?", "Tentu, Anda butuh apa?"],
      ["Can you give me a hand with this?", "Bisakah kamu membantuku dengan ini?", "Pertanyaan", "A2", "Meminta bantuan, misalnya mengangkat barang.", "Of course. Where do you want it?", "Tentu. Mau ditaruh di mana?"],
      ["Could you open the door for me?", "Bisakah Anda membukakan pintu untuk saya?", "Pertanyaan", "A1", "Meminta tolong membukakan pintu, misalnya saat tangan penuh.", "Sure, no problem.", "Tentu, tidak masalah."],
      ["I need some help with this.", "Saya butuh bantuan untuk ini.", "Pernyataan", "A1", "Menyatakan bahwa kamu membutuhkan bantuan."],
      ["Would you mind waiting a moment?", "Apakah Anda keberatan menunggu sebentar?", "Pertanyaan", "A2", "Meminta seseorang menunggu dengan sangat sopan.", "Not at all, take your time.", "Tidak keberatan sama sekali, santai saja."],
      ["Please speak more slowly.", "Tolong bicara lebih pelan.", "Ungkapan", "A1", "Meminta lawan bicara memperlambat bicaranya."],
      ["Could you say that again, please?", "Bisakah Anda mengulanginya lagi?", "Pertanyaan", "A1", "Meminta pengulangan karena tidak mendengar dengan jelas.", "Of course. I'll say it again slowly.", "Tentu. Saya ulangi pelan-pelan."],
      ["How do you say this in English?", "Bagaimana cara mengatakan ini dalam bahasa Inggris?", "Pertanyaan", "A2", "Bertanya padanan kata atau kalimat dalam bahasa Inggris.", "In English, we say \"thank you.\"", "Dalam bahasa Inggris, kita bilang \"thank you.\""],
      ["Can I borrow your pen?", "Bolehkah saya meminjam pulpenmu?", "Pertanyaan", "A1", "Meminjam barang milik orang lain.", "Sure, here you go.", "Tentu, ini dia."],
      ["Could you show me how to do this?", "Bisakah Anda menunjukkan cara melakukannya?", "Pertanyaan", "A2", "Meminta ditunjukkan cara mengerjakan sesuatu.", "Sure, watch me first.", "Tentu, perhatikan saya dulu."],
      ["Please don't touch that.", "Tolong jangan sentuh itu.", "Ungkapan", "A1", "Meminta seseorang tidak menyentuh sesuatu."],
      ["Let me help you with that.", "Biar saya bantu dengan itu.", "Ungkapan", "A1", "Menawarkan bantuan kepada orang lain.", "Thanks, that's very kind of you.", "Terima kasih, Anda sangat baik."],
      ["Do you need any help?", "Apakah kamu butuh bantuan?", "Pertanyaan", "A1", "Menanyakan apakah seseorang memerlukan bantuan.", "Yes, please. Could you hold this for me?", "Ya, tolong. Bisakah kamu memegang ini untuk saya?"],
      ["Yes, please. That would be great.", "Ya, tolong. Itu akan sangat membantu.", "Jawaban", "A1", "Menerima tawaran bantuan dengan senang hati."],
      ["I'm happy to help.", "Saya senang bisa membantu.", "Jawaban", "A1", "Membalas ucapan terima kasih setelah membantu."],
    ],
  },
  {
    id: "belanja-harga",
    name: "Belanja & Harga",
    emoji: "🛒",
    rows: [
      ["How much is this?", "Berapa harga ini?", "Pertanyaan", "A1", "Menanyakan harga suatu barang.", "It's fifty thousand rupiah.", "Harganya lima puluh ribu rupiah."],
      ["How much does it cost in total?", "Berapa total biayanya?", "Pertanyaan", "A2", "Menanyakan total harga yang harus dibayar.", "The total is two hundred thousand rupiah.", "Totalnya dua ratus ribu rupiah."],
      ["That's too expensive for me.", "Itu terlalu mahal untuk saya.", "Pernyataan", "A1", "Menyatakan harga terlalu mahal, awal menawar."],
      ["Can you give me a discount?", "Bisakah Anda memberi saya diskon?", "Pertanyaan", "A1", "Meminta potongan harga saat berbelanja.", "I can give you ten percent off.", "Saya bisa memberi diskon sepuluh persen."],
      ["Do you have this in a smaller size?", "Apakah ada ukuran yang lebih kecil?", "Pertanyaan", "A2", "Menanyakan ukuran lain dari barang yang sama.", "Let me check for you.", "Biar saya periksa dulu untuk Anda."],
      ["I'm just looking, thanks.", "Saya hanya melihat-lihat, terima kasih.", "Jawaban", "A1", "Menjawab tawaran bantuan penjaga toko."],
      ["Can I pay by card?", "Bisakah saya membayar dengan kartu?", "Pertanyaan", "A1", "Menanyakan cara pembayaran dengan kartu.", "Yes, we accept cards and cash.", "Ya, kami menerima kartu dan tunai."],
      ["Is this on sale?", "Apakah ini sedang diskon?", "Pertanyaan", "A2", "Menanyakan apakah barang sedang promo.", "Yes, it's 20% off today.", "Ya, hari ini diskon 20%."],
      ["I'll take this one.", "Saya ambil yang ini.", "Pernyataan", "A1", "Memutuskan membeli barang yang dipilih."],
      ["Can I try this on?", "Bolehkah saya mencobanya?", "Pertanyaan", "A1", "Meminta izin mencoba pakaian di toko.", "Sure, the fitting room is over there.", "Tentu, ruang gantinya di sebelah sana."],
      ["Do you have a cheaper one?", "Apakah ada yang lebih murah?", "Pertanyaan", "A2", "Menanyakan pilihan barang yang lebih murah.", "Yes, this one is cheaper.", "Ya, yang ini lebih murah."],
      ["Keep the change.", "Kembaliannya untuk Anda saja.", "Ungkapan", "A2", "Memberikan uang kembalian sebagai tip."],
      ["Yes, we have it in blue too.", "Ya, kami juga punya yang warna biru.", "Jawaban", "A1", "Penjual menjawab pertanyaan tentang pilihan warna."],
      ["This doesn't fit me.", "Ini tidak pas untuk saya.", "Pernyataan", "A1", "Menyatakan pakaian tidak pas setelah dicoba."],
      ["What time do you close?", "Jam berapa toko ini tutup?", "Pertanyaan", "A1", "Menanyakan jam tutup toko.", "We close at nine tonight.", "Kami tutup jam sembilan malam ini."],
    ],
  },
  {
    id: "makan-restoran",
    name: "Makan & Restoran",
    emoji: "🍽️",
    rows: [
      ["Can I see the menu, please?", "Bolehkah saya melihat menunya?", "Pertanyaan", "A1", "Meminta menu di restoran.", "Sure, here you are.", "Tentu, ini dia."],
      ["I'd like to order fried rice.", "Saya ingin memesan nasi goreng.", "Pernyataan", "A1", "Memesan makanan di restoran."],
      ["What do you recommend?", "Apa rekomendasi Anda?", "Pertanyaan", "A2", "Meminta rekomendasi menu dari pelayan.", "The grilled chicken is really popular.", "Ayam bakarnya sangat populer."],
      ["Is this spicy?", "Apakah ini pedas?", "Pertanyaan", "A1", "Menanyakan tingkat kepedasan makanan.", "A little spicy, but not too hot.", "Sedikit pedas, tapi tidak terlalu pedas."],
      ["Can I have a glass of water, please?", "Bolehkah saya minta segelas air?", "Pertanyaan", "A1", "Meminta segelas air minum.", "Of course. I'll bring it right away.", "Tentu. Segera saya bawakan."],
      ["I'm allergic to peanuts.", "Saya alergi kacang tanah.", "Pernyataan", "A2", "Memberi tahu pelayan tentang alergi makanan."],
      ["The food is delicious.", "Makanannya enak.", "Pernyataan", "A1", "Memuji makanan yang disajikan."],
      ["Could we have the bill, please?", "Bisakah kami minta tagihannya?", "Pertanyaan", "A2", "Meminta tagihan setelah selesai makan.", "Sure, I'll bring it to your table.", "Tentu, saya bawakan ke meja Anda."],
      ["A table for two, please.", "Meja untuk dua orang, tolong.", "Ungkapan", "A1", "Meminta meja saat tiba di restoran."],
      ["What would you like to drink?", "Anda ingin minum apa?", "Pertanyaan", "A1", "Pelayan menanyakan pilihan minuman.", "I'd like an iced tea, please.", "Saya ingin es teh, tolong."],
      ["I'd like an iced tea, please.", "Saya ingin es teh, tolong.", "Jawaban", "A1", "Menjawab pertanyaan tentang pilihan minuman."],
      ["No sugar, please.", "Tanpa gula, tolong.", "Ungkapan", "A1", "Memesan minuman tanpa gula."],
      ["Can you make it less spicy?", "Bisakah dibuat tidak terlalu pedas?", "Pertanyaan", "A2", "Meminta makanan dibuat lebih tidak pedas.", "Sure, we'll make it mild.", "Tentu, akan kami buat tidak pedas."],
      ["I'm full, thank you.", "Saya sudah kenyang, terima kasih.", "Jawaban", "A1", "Menolak tawaran tambah makanan karena sudah kenyang."],
      ["Enjoy your meal!", "Selamat makan!", "Ungkapan", "A1", "Ucapan sebelum seseorang mulai makan."],
    ],
  },
  {
    id: "arah-transportasi",
    name: "Arah & Transportasi",
    emoji: "🧭",
    rows: [
      ["Excuse me, where is the nearest pharmacy?", "Permisi, di mana apotek terdekat?", "Pertanyaan", "A2", "Menanyakan lokasi apotek terdekat.", "It's just around the corner.", "Letaknya tepat di belokan sana."],
      ["How do I get to the airport?", "Bagaimana cara saya ke bandara?", "Pertanyaan", "A2", "Menanyakan cara menuju bandara.", "You can take a taxi or the airport bus.", "Anda bisa naik taksi atau bus bandara."],
      ["Is it far from here?", "Apakah jauh dari sini?", "Pertanyaan", "A1", "Menanyakan jarak suatu tempat dari sini.", "No, it's only a five-minute walk.", "Tidak, hanya lima menit jalan kaki."],
      ["Turn left at the traffic light.", "Belok kiri di lampu lalu lintas.", "Jawaban", "A1", "Memberi petunjuk arah kepada orang yang bertanya."],
      ["Go straight ahead.", "Jalan lurus saja.", "Jawaban", "A1", "Memberi petunjuk arah lurus."],
      ["It's on your right.", "Tempatnya ada di sebelah kanan Anda.", "Jawaban", "A1", "Menunjukkan posisi tempat di sebelah kanan."],
      ["Can you take me to this address?", "Bisakah Anda mengantar saya ke alamat ini?", "Pertanyaan", "A1", "Meminta sopir mengantar ke alamat tertentu.", "Sure, hop in.", "Tentu, silakan naik."],
      ["How long does it take to get there?", "Berapa lama perjalanan ke sana?", "Pertanyaan", "A2", "Menanyakan lama perjalanan ke suatu tempat.", "About thirty minutes, depending on traffic.", "Sekitar tiga puluh menit, tergantung lalu lintas."],
      ["Where is the bus stop?", "Di mana halte busnya?", "Pertanyaan", "A1", "Menanyakan lokasi halte bus.", "It's across the street.", "Letaknya di seberang jalan."],
      ["I think we're lost.", "Sepertinya kita tersesat.", "Pernyataan", "A2", "Menyatakan bahwa kalian tersesat."],
      ["Please stop here.", "Tolong berhenti di sini.", "Ungkapan", "A1", "Meminta sopir berhenti di titik ini."],
      ["Is there a train station nearby?", "Apakah ada stasiun kereta di dekat sini?", "Pertanyaan", "A2", "Menanyakan keberadaan stasiun kereta terdekat.", "Yes, it's two blocks from here.", "Ya, letaknya dua blok dari sini."],
      ["You can't miss it.", "Tempatnya mudah ditemukan, Anda tidak akan melewatkannya.", "Ungkapan", "A2", "Meyakinkan bahwa tempat tujuan mudah terlihat."],
      ["Which bus goes to the city center?", "Bus mana yang pergi ke pusat kota?", "Pertanyaan", "A2", "Menanyakan bus yang menuju pusat kota.", "Bus number five goes there.", "Bus nomor lima pergi ke sana."],
      ["Watch out!", "Hati-hati!", "Ungkapan", "A1", "Memperingatkan bahaya, misalnya kendaraan yang lewat."],
    ],
  },
  {
    id: "waktu-jadwal",
    name: "Waktu & Jadwal",
    emoji: "🕐",
    rows: [
      ["What time is it?", "Jam berapa sekarang?", "Pertanyaan", "A1", "Menanyakan waktu saat ini.", "It's half past seven.", "Sekarang jam setengah delapan."],
      ["It's half past seven.", "Sekarang jam setengah delapan.", "Jawaban", "A1", "Menjawab pertanyaan tentang jam."],
      ["What time do we meet?", "Jam berapa kita bertemu?", "Pertanyaan", "A1", "Menanyakan jam pertemuan.", "Let's meet at nine.", "Ayo bertemu jam sembilan."],
      ["I'm running late.", "Saya terlambat.", "Pernyataan", "A2", "Memberi tahu bahwa kamu akan terlambat."],
      ["Are you free tomorrow?", "Apakah kamu luang besok?", "Pertanyaan", "A1", "Menanyakan ketersediaan waktu besok.", "Yes, I'm free in the afternoon.", "Ya, saya luang di sore hari."],
      ["Let's meet at nine in the morning.", "Ayo bertemu jam sembilan pagi.", "Pernyataan", "A1", "Mengusulkan jam pertemuan di pagi hari."],
      ["How long will it take?", "Berapa lama waktu yang dibutuhkan?", "Pertanyaan", "A2", "Menanyakan durasi suatu kegiatan atau proses.", "It should take about an hour.", "Seharusnya sekitar satu jam."],
      ["I have an appointment at three.", "Saya punya janji jam tiga.", "Pernyataan", "A2", "Memberi tahu jadwal janji temu."],
      ["Can we move it to Friday?", "Bisakah kita memindahkannya ke hari Jumat?", "Pertanyaan", "A2", "Meminta mengubah jadwal ke hari lain.", "Friday works for me.", "Hari Jumat cocok untuk saya."],
      ["That works for me.", "Itu cocok untuk saya.", "Jawaban", "A2", "Menyetujui usulan jadwal atau rencana."],
      ["See you tomorrow.", "Sampai jumpa besok.", "Ungkapan", "A1", "Berpamitan dengan rencana bertemu besok."],
      ["I need to leave now.", "Saya harus pergi sekarang.", "Pernyataan", "A1", "Memberi tahu bahwa kamu harus segera pergi."],
      ["What day is it today?", "Hari ini hari apa?", "Pertanyaan", "A1", "Menanyakan hari ini hari apa.", "Today is Monday.", "Hari ini hari Senin."],
      ["It's getting late.", "Sudah mulai larut.", "Pernyataan", "A1", "Menyatakan waktu sudah larut."],
      ["Don't be late.", "Jangan terlambat.", "Ungkapan", "A1", "Mengingatkan seseorang agar tidak terlambat."],
    ],
  },
  {
    id: "telepon-chat",
    name: "Telepon & Chat",
    emoji: "📱",
    rows: [
      ["Hello, who's speaking?", "Halo, ini dengan siapa?", "Pertanyaan", "A1", "Menanyakan siapa yang menelepon.", "Hi, this is Rina.", "Hai, ini Rina."],
      ["This is Rina speaking.", "Ini Rina.", "Jawaban", "A1", "Memperkenalkan diri saat menelepon."],
      ["Can I speak to Budi, please?", "Bisakah saya bicara dengan Budi?", "Pertanyaan", "A1", "Meminta disambungkan dengan orang tertentu.", "Hold on, I'll get him.", "Tunggu sebentar, saya panggilkan dia."],
      ["Hold on a moment, please.", "Tunggu sebentar, tolong.", "Ungkapan", "A1", "Meminta lawan bicara menunggu di telepon."],
      ["I'll call you back later.", "Saya akan meneleponmu kembali nanti.", "Pernyataan", "A2", "Berjanji menelepon kembali nanti."],
      ["Sorry, I missed your call.", "Maaf, saya melewatkan panggilanmu.", "Pernyataan", "A2", "Meminta maaf karena tidak mengangkat telepon."],
      ["Can you hear me?", "Bisakah kamu mendengar saya?", "Pertanyaan", "A1", "Memastikan suara terdengar di telepon.", "Yes, I can hear you clearly.", "Ya, saya bisa mendengarmu dengan jelas."],
      ["The connection is bad.", "Koneksinya buruk.", "Pernyataan", "A1", "Mengeluhkan koneksi telepon atau internet yang buruk."],
      ["Please send me a message.", "Tolong kirimkan saya pesan.", "Ungkapan", "A1", "Meminta seseorang mengirim pesan."],
      ["Did you get my message?", "Apakah kamu menerima pesanku?", "Pertanyaan", "A2", "Memastikan pesan chat sudah diterima.", "Yes, I just read it.", "Ya, saya baru saja membacanya."],
      ["I'll text you the address.", "Saya akan mengirim alamatnya lewat pesan.", "Pernyataan", "A2", "Berjanji mengirim alamat lewat chat."],
      ["Are you online?", "Apakah kamu sedang online?", "Pertanyaan", "A1", "Menanyakan apakah seseorang sedang online.", "Yes, I'm online now.", "Ya, saya sedang online sekarang."],
      ["My phone is about to die.", "Baterai ponsel saya hampir habis.", "Pernyataan", "A2", "Memberi tahu baterai ponsel hampir habis."],
      ["Let's talk later.", "Kita bicara nanti saja.", "Ungkapan", "A1", "Menunda pembicaraan ke waktu lain."],
      ["Thanks for calling.", "Terima kasih sudah menelepon.", "Ungkapan", "A1", "Berterima kasih di akhir percakapan telepon."],
    ],
  },
  {
    id: "kerja",
    name: "Kerja",
    emoji: "💼",
    rows: [
      ["What do you do for a living?", "Apa pekerjaanmu?", "Pertanyaan", "A2", "Menanyakan pekerjaan seseorang.", "I work as a computer technician.", "Saya bekerja sebagai teknisi komputer."],
      ["I work as a computer technician.", "Saya bekerja sebagai teknisi komputer.", "Jawaban", "A2", "Menjawab pertanyaan tentang pekerjaan."],
      ["I have a meeting at ten.", "Saya ada rapat jam sepuluh.", "Pernyataan", "A1", "Memberi tahu jadwal rapat."],
      ["Can we talk about this later?", "Bisakah kita membicarakan ini nanti?", "Pertanyaan", "A2", "Meminta menunda pembahasan ke nanti.", "Sure, let's talk after lunch.", "Tentu, kita bicara setelah makan siang."],
      ["I'll send you the file today.", "Saya akan mengirimkan filenya hari ini.", "Pernyataan", "A1", "Berjanji mengirim file hari ini."],
      ["The deadline is tomorrow.", "Tenggat waktunya besok.", "Pernyataan", "A2", "Memberi tahu batas waktu pekerjaan."],
      ["I'm working from home today.", "Saya bekerja dari rumah hari ini.", "Pernyataan", "A1", "Memberi tahu sedang bekerja dari rumah."],
      ["Could you check this for me?", "Bisakah Anda memeriksa ini untuk saya?", "Pertanyaan", "A1", "Meminta rekan memeriksa hasil kerja.", "Sure, I'll take a look.", "Tentu, akan saya lihat."],
      ["Let me check first.", "Biar saya periksa dulu.", "Jawaban", "A1", "Menjawab permintaan dengan memeriksa dulu."],
      ["We need to finish this today.", "Kita harus menyelesaikan ini hari ini.", "Pernyataan", "A1", "Menegaskan pekerjaan harus selesai hari ini."],
      ["Good job, everyone!", "Kerja bagus, semuanya!", "Ungkapan", "A1", "Memuji hasil kerja tim."],
      ["I'm on my lunch break.", "Saya sedang istirahat makan siang.", "Pernyataan", "A2", "Memberi tahu sedang jam istirahat makan siang."],
      ["What time does work start?", "Jam berapa kerja dimulai?", "Pertanyaan", "A1", "Menanyakan jam mulai bekerja.", "We start at eight in the morning.", "Kami mulai jam delapan pagi."],
      ["I need a day off tomorrow.", "Saya butuh libur besok.", "Pernyataan", "A2", "Meminta atau menyatakan butuh hari libur."],
      ["Let's take a short break.", "Ayo istirahat sebentar.", "Ungkapan", "A1", "Mengajak istirahat sejenak dari pekerjaan."],
    ],
  },
  {
    id: "kesehatan",
    name: "Kesehatan",
    emoji: "🏥",
    rows: [
      ["I don't feel well.", "Saya merasa tidak enak badan.", "Pernyataan", "A1", "Menyatakan badan terasa tidak enak."],
      ["What's wrong?", "Ada apa? Kamu kenapa?", "Pertanyaan", "A1", "Menanyakan apa yang terjadi saat seseorang tampak sakit.", "I have a headache.", "Saya sakit kepala."],
      ["I have a headache.", "Saya sakit kepala.", "Jawaban", "A1", "Menjawab keluhan sakit kepala."],
      ["I have a fever.", "Saya demam.", "Jawaban", "A1", "Menjawab keluhan demam."],
      ["My stomach hurts.", "Perut saya sakit.", "Jawaban", "A1", "Menjawab keluhan sakit perut."],
      ["You should see a doctor.", "Kamu sebaiknya pergi ke dokter.", "Pernyataan", "A2", "Menyarankan seseorang berobat ke dokter."],
      ["I need to buy some medicine.", "Saya perlu membeli obat.", "Pernyataan", "A1", "Menyatakan perlu membeli obat."],
      ["How are you feeling now?", "Bagaimana perasaanmu sekarang?", "Pertanyaan", "A1", "Menanyakan kondisi orang yang sedang sakit.", "A bit better, thanks.", "Agak lebih baik, terima kasih."],
      ["Get well soon!", "Semoga cepat sembuh!", "Ungkapan", "A1", "Mendoakan orang sakit agar cepat sembuh."],
      ["I need to rest today.", "Saya perlu istirahat hari ini.", "Pernyataan", "A1", "Menyatakan perlu beristirahat hari ini."],
      ["Are you taking any medicine?", "Apakah Anda sedang minum obat?", "Pertanyaan", "A2", "Menanyakan apakah seseorang sedang mengonsumsi obat.", "Yes, twice a day after meals.", "Ya, dua kali sehari setelah makan."],
      ["Drink plenty of water.", "Minumlah air yang banyak.", "Ungkapan", "A1", "Menyarankan minum air yang cukup saat sakit."],
      ["I hurt my leg.", "Kaki saya cedera.", "Pernyataan", "A2", "Memberi tahu kaki cedera atau terluka."],
      ["Where does it hurt?", "Bagian mana yang sakit?", "Pertanyaan", "A1", "Menanyakan lokasi rasa sakit.", "My back hurts.", "Punggung saya sakit."],
      ["Take care and rest well.", "Jaga kesehatan dan istirahat yang cukup.", "Ungkapan", "A2", "Berpamitan dengan orang yang sedang sakit."],
    ],
  },
  {
    id: "cuaca-basa-basi",
    name: "Cuaca & Basa-basi",
    emoji: "🌤️",
    rows: [
      ["It's a beautiful day today.", "Hari ini cuacanya indah.", "Pernyataan", "A1", "Basa-basi tentang cuaca yang cerah."],
      ["It's really hot today.", "Hari ini panas sekali.", "Pernyataan", "A1", "Mengomentari cuaca yang sangat panas."],
      ["Is it going to rain today?", "Apakah hari ini akan hujan?", "Pertanyaan", "A2", "Menanyakan perkiraan hujan hari ini.", "I think so. The sky looks dark.", "Sepertinya iya. Langit terlihat gelap."],
      ["Yes, it looks like rain.", "Ya, sepertinya akan hujan.", "Jawaban", "A2", "Menjawab pertanyaan tentang kemungkinan hujan."],
      ["Don't forget your umbrella.", "Jangan lupa payungmu.", "Ungkapan", "A1", "Mengingatkan membawa payung saat cuaca mendung."],
      ["The weather is nice today, isn't it?", "Cuacanya enak hari ini, ya?", "Pertanyaan", "A2", "Basa-basi mengomentari cuaca yang enak.", "Yes, it's perfect for a walk.", "Ya, sempurna untuk jalan-jalan."],
      ["It's raining heavily.", "Hujannya deras.", "Pernyataan", "A1", "Menyatakan hujan sedang turun deras."],
      ["It's a bit chilly this morning.", "Pagi ini agak dingin.", "Pernyataan", "A2", "Mengomentari udara pagi yang agak dingin."],
      ["What a lovely day!", "Hari yang indah sekali!", "Ungkapan", "A1", "Mengagumi hari yang cerah dan menyenangkan."],
      ["Did you have a good trip?", "Apakah perjalananmu menyenangkan?", "Pertanyaan", "A2", "Menanyakan perjalanan seseorang.", "Yes, it was wonderful.", "Ya, perjalanannya menyenangkan sekali."],
      ["How was your flight?", "Bagaimana penerbanganmu?", "Pertanyaan", "A1", "Menanyakan pengalaman penerbangan seseorang.", "It was smooth, thanks.", "Penerbangannya lancar, terima kasih."],
      ["Traffic was terrible today.", "Lalu lintas hari ini parah sekali.", "Pernyataan", "A2", "Basa-basi mengeluhkan kemacetan."],
      ["Busy day, huh?", "Hari yang sibuk, ya?", "Pertanyaan", "A2", "Basa-basi kepada orang yang tampak sibuk.", "Yeah, it's been non-stop.", "Iya, sibuk terus tanpa henti."],
      ["I hope the weather gets better.", "Saya harap cuacanya membaik.", "Pernyataan", "A2", "Mengharapkan cuaca segera membaik."],
      ["Enjoy the rest of your day.", "Selamat menikmati sisa harimu.", "Ungkapan", "A2", "Berpamitan dengan ramah di siang hari."],
    ],
  },
  {
    id: "ungkapan-perasaan",
    name: "Ungkapan Perasaan",
    emoji: "💬",
    rows: [
      ["I'm so happy today.", "Saya sangat senang hari ini.", "Pernyataan", "A1", "Mengungkapkan rasa senang hari ini."],
      ["I'm really tired.", "Saya sangat lelah.", "Pernyataan", "A1", "Mengungkapkan rasa lelah."],
      ["I'm a bit nervous.", "Saya agak gugup.", "Pernyataan", "A2", "Mengungkapkan rasa gugup, misalnya sebelum presentasi."],
      ["That makes me sad.", "Itu membuat saya sedih.", "Pernyataan", "A1", "Mengungkapkan kesedihan karena sesuatu."],
      ["I'm worried about tomorrow.", "Saya khawatir tentang besok.", "Pernyataan", "A2", "Mengungkapkan kekhawatiran tentang besok."],
      ["Are you angry with me?", "Apakah kamu marah padaku?", "Pertanyaan", "A1", "Menanyakan apakah seseorang marah padamu.", "No, I'm not angry. I'm just tired.", "Tidak, saya tidak marah. Saya hanya lelah."],
      ["I'm not angry, I'm just tired.", "Saya tidak marah, saya hanya lelah.", "Jawaban", "A2", "Menjelaskan bahwa kamu lelah, bukan marah."],
      ["I'm excited about the trip.", "Saya bersemangat tentang perjalanan itu.", "Pernyataan", "A2", "Mengungkapkan antusiasme tentang perjalanan."],
      ["I feel stressed lately.", "Akhir-akhir ini saya merasa stres.", "Pernyataan", "A2", "Mengungkapkan rasa stres belakangan ini."],
      ["That's great news!", "Itu kabar yang bagus!", "Ungkapan", "A1", "Menanggapi kabar baik dengan gembira."],
      ["I'm sorry to hear that.", "Saya turut prihatin mendengarnya.", "Ungkapan", "A2", "Menunjukkan simpati atas kabar buruk."],
      ["I miss you.", "Saya merindukanmu.", "Ungkapan", "A1", "Mengungkapkan rasa rindu kepada seseorang."],
      ["How do you feel about it?", "Bagaimana perasaanmu tentang itu?", "Pertanyaan", "A2", "Menanyakan perasaan seseorang tentang sesuatu.", "I feel good about it.", "Saya merasa baik tentang itu."],
      ["Why are you smiling?", "Kenapa kamu tersenyum?", "Pertanyaan", "A1", "Menanyakan alasan seseorang tersenyum.", "Because I'm happy.", "Karena saya senang."],
      ["I'm feeling better now, thanks.", "Saya merasa lebih baik sekarang, terima kasih.", "Jawaban", "A1", "Menjawab perhatian orang lain bahwa perasaan membaik."],
    ],
  },
  {
    id: "setuju-tidak-setuju",
    name: "Setuju & Tidak Setuju",
    emoji: "👍",
    rows: [
      ["I agree with you.", "Saya setuju denganmu.", "Pernyataan", "A1", "Menyatakan persetujuan dengan pendapat orang lain."],
      ["I don't think so.", "Saya rasa tidak begitu.", "Jawaban", "A1", "Menjawab dengan ketidaksetujuan secara halus."],
      ["That sounds good to me.", "Kedengarannya bagus untuk saya.", "Jawaban", "A2", "Menyetujui usulan atau rencana."],
      ["You're absolutely right.", "Kamu benar sekali.", "Pernyataan", "A2", "Menegaskan pendapat orang lain benar."],
      ["I'm not sure about that.", "Saya tidak yakin tentang itu.", "Pernyataan", "A2", "Mengungkapkan keraguan terhadap sesuatu."],
      ["Do you agree with me?", "Apakah kamu setuju denganku?", "Pertanyaan", "A1", "Menanyakan persetujuan lawan bicara.", "Yes, I totally agree.", "Ya, saya sangat setuju."],
      ["Let's do it your way.", "Ayo kita lakukan dengan caramu.", "Ungkapan", "A2", "Mengalah dan mengikuti cara orang lain."],
      ["I see your point.", "Saya memahami maksudmu.", "Pernyataan", "A2", "Menunjukkan paham sudut pandang orang lain."],
      ["Maybe you're right.", "Mungkin kamu benar.", "Jawaban", "A1", "Mengakui kemungkinan orang lain benar."],
      ["I disagree, but I respect your opinion.", "Saya tidak setuju, tetapi saya menghargai pendapatmu.", "Pernyataan", "A2", "Tidak setuju dengan tetap menghormati pendapat lain."],
      ["What do you think?", "Menurutmu bagaimana?", "Pertanyaan", "A1", "Meminta pendapat seseorang.", "I think it's a good idea.", "Menurut saya itu ide yang bagus."],
      ["I think it's a good idea.", "Menurut saya itu ide yang bagus.", "Jawaban", "A1", "Menjawab permintaan pendapat dengan persetujuan."],
      ["Exactly!", "Tepat sekali!", "Ungkapan", "A1", "Menegaskan persetujuan dengan antusias."],
      ["That's true.", "Itu benar.", "Jawaban", "A1", "Membetulkan atau menyetujui pernyataan orang lain."],
      ["Let's agree to disagree.", "Kita sepakat untuk berbeda pendapat saja.", "Ungkapan", "A2", "Mengakhiri perdebatan dengan damai meski berbeda pendapat."],
    ],
  },
];

/** Slug stabil dari kalimat bahasa Inggris, mis. "How much is this?" -> "how-much-is-this". */
function slugify(en: string): string {
  return en
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const usedIds = new Set<string>();

function uniqueId(en: string, themeId: string, order: number): string {
  const base = slugify(en) || `${themeId}-${order}`;
  if (!usedIds.has(base)) {
    usedIds.add(base);
    return base;
  }
  const withTheme = `${base}-${themeId}`;
  if (!usedIds.has(withTheme)) {
    usedIds.add(withTheme);
    return withTheme;
  }
  const withNumber = `${withTheme}-${order}`;
  usedIds.add(withNumber);
  return withNumber;
}

export const SENTENCE_THEMES: SentenceTheme[] = RAW_THEMES.map((theme) => ({
  id: theme.id,
  name: theme.name,
  emoji: theme.emoji,
  sentences: theme.rows.map(([en, idn, type, level, context, replyEn, replyIdn], index) => {
    const order = index + 1;
    return {
      id: uniqueId(en, theme.id, order),
      en,
      idn,
      type,
      level,
      context,
      ...(replyEn ? { replyEn } : {}),
      ...(replyIdn ? { replyIdn } : {}),
      themeId: theme.id,
      themeName: theme.name,
      order,
    };
  }),
}));

export const SENTENCE_BANK: DailySentence[] = SENTENCE_THEMES.flatMap(
  (theme) => theme.sentences,
);

export const SENTENCE_BANK_IDS: string[] = SENTENCE_BANK.map((sentence) => sentence.id);

const SENTENCE_BY_ID = new Map<string, DailySentence>(
  SENTENCE_BANK.map((sentence) => [sentence.id, sentence]),
);

export function getSentence(id: string): DailySentence | undefined {
  return SENTENCE_BY_ID.get(id);
}
