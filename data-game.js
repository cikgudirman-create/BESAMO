// data-game.js
// Materi: Hidup Lapang Dengan Berbagi (ZIS, Hadiah, & Hikmah)
// Kelas 5 PAI & Budi Pekerti

const itemsDB = {
    // Level 1: Zakat Fitrah & Infak (Kewajiban Dasar)
    "niat": { e: "💭", n: "Niat Ikhlas" }, 
    "beras": { e: "🌾", n: "Beras/Makanan Pokok" }, 
    "z_fitrah": { e: "🧺", n: "Zakat Fitrah" },
    "uang": { e: "💵", n: "Harta/Uang" }, 
    "masjid": { e: "🕌", n: "Kepentingan Umum" }, 
    "infak": { e: "📥", n: "Infak" },
    "idul_fitri": { e: "🌙", n: "Sebelum Salat Id" },
    "muzakki": { e: "👤", n: "Muzakki (Pemberi)" },
    
    // Level 2: Zakat Mal & Hadiah (Ketentuan Harta)
    "emas": { e: "✨", n: "Emas/Perak" }, 
    "haul": { e: "⏳", n: "Masa Haul (1 Thn)" }, 
    "z_mal": { e: "💰", n: "Zakat Mal" },
    "nishab": { e: "📏", n: "Batas Nishab" },
    "prestasi": { e: "🏆", n: "Prestasi/Kebaikan" }, 
    "hadiah": { e: "🎁", n: "Hadiah" }, 
    "mustahik": { e: "👥", n: "8 Asnaf (Penerima)" },
    "fakir_miskin": { e: "👳", n: "Fakir & Miskin" },
    
    // Level 3: Sedekah & Hikmah Berbagi (Sosial & Spiritual)
    "senyum": { e: "😊", n: "Senyum Tulus" }, 
    "sedekah": { e: "🤲", n: "Sedekah" },
    "ilmu": { e: "📚", n: "Ilmu Bermanfaat" }, 
    "tenaga": { e: "💪", n: "Bantuan Tenaga" }, 
    "s_jariyah": { e: "🌟", n: "Amal Jariyah" },
    "syukur": { e: "🙏", n: "Rasa Syukur" },
    "berkah": { e: "🌈", n: "Keberkahan Harta" },
    "duri_jalan": { e: "🚧", n: "Buang Penghalang" },
    "iman": { e: "⚓", n: "Cabang Iman" },
    "lapang_hati": { e: "🔓", n: "Hati Lapang" }
};

const bankRecipes = [
    // --- LEVEL 1: ZAKAT FITRAH & INFAK ---
    { id: "z_fitrah", in: ["niat", "beras"], lvl: 1, msg: "Zakat Fitrah menggunakan makanan pokok untuk mensucikan jiwa orang yang berpuasa." },
    { id: "infak", in: ["uang", "masjid"], lvl: 1, msg: "Infak dikeluarkan untuk kemaslahatan umat seperti membangun atau memakmurkan masjid." },
    { id: "muzakki", in: ["z_fitrah", "uang"], lvl: 1, msg: "Muzakki adalah sebutan bagi umat Islam yang mampu dan telah menunaikan kewajiban zakatnya." },
    { id: "z_fitrah", in: ["idul_fitri", "niat"], lvl: 1, msg: "Batas akhir penyerahan zakat fitrah adalah sebelum jemaah melaksanakan salat Idul Fitri." },
    { id: "infak", in: ["niat", "uang"], lvl: 1, msg: "Infak dapat diberikan kapan saja tanpa harus menunggu jumlah harta tertentu (nishab)." },

    // --- LEVEL 2: ZAKAT MAL & HADIAH ---
    { id: "z_mal", in: ["emas", "haul"], lvl: 2, msg: "Zakat Mal wajib dikeluarkan jika harta simpanan telah genap dimiliki selama satu tahun hijriah." },
    { id: "nishab", in: ["emas", "z_mal"], lvl: 2, msg: "Nishab adalah ambang batas minimal jumlah harta simpanan yang mewajibkan seseorang berzakat." },
    { id: "hadiah", in: ["prestasi", "niat"], lvl: 2, msg: "Hadiah diberikan sebagai bentuk apresiasi dan kasih sayang atas kebaikan atau prestasi seseorang." },
    { id: "mustahik", in: ["z_mal", "fakir_miskin"], lvl: 2, msg: "Fakir dan Miskin termasuk dalam 8 golongan yang paling berhak menerima manfaat zakat." },
    { id: "z_mal", in: ["uang", "nishab"], lvl: 2, msg: "Zakat Mal dari harta uang/emas berfungsi membersihkan harta dari hak orang lain yang tertitip di dalamnya." },

    // --- LEVEL 3: SEDEKAH & HIKMAH BERBAGI ---
    { id: "sedekah", in: ["senyum", "niat"], lvl: 3, msg: "Bahkan senyum yang tulus saat bertemu saudara adalah sedekah yang bernilai pahala." },
    { id: "s_jariyah", in: ["ilmu", "tenaga"], lvl: 3, msg: "Amal Jariyah adalah perbuatan baik yang manfaatnya terus dirasakan dan pahalanya mengalir abadi." },
    { id: "iman", in: ["duri_jalan", "niat"], lvl: 3, msg: "Menyingkirkan batu atau duri dari jalanan adalah bukti nyata keimanan dalam bentuk kepedulian sosial." },
    { id: "berkah", in: ["syukur", "sedekah"], lvl: 3, msg: "Harta yang disedekahkan dengan rasa syukur tidak akan berkurang, melainkan bertambah keberkahannya." },
    { id: "lapang_hati", in: ["berkah", "niat"], lvl: 3, msg: "Gemar berbagi melapangkan hati, menjauhkan diri dari sifat kikir, dan mendekatkan diri kepada Allah." }
];

const bankQuizzes = [
    // Seputar Zakat
    { q: "Apa arti harfiah dari Zakat?", o: ["Membuang", "Mensucikan dan Tumbuh", "Meminjam", "Menjual"], a: 1 },
    { q: "Berapa kadar Zakat Fitrah per orang?", o: ["2.5 kg atau 3.5 liter", "5 kg", "1 kg", "10 kg"], a: 0 },
    { q: "Siapakah yang disebut Mustahik?", o: ["Orang yang memberi zakat", "Orang yang menerima zakat", "Petugas pos", "Orang yang sangat kaya"], a: 1 },
    { q: "Syarat masa kepemilikan harta selama satu tahun disebut...", o: ["Nishab", "Kadar", "Haul", "Wajib"], a: 2 },
    { q: "Golongan yang banyak hutang untuk kebaikan disebut...", o: ["Mualaf", "Gharimin", "Fisabilillah", "Ibnu Sabil"], a: 1 },
    
    // Seputar Infak & Sedekah
    { q: "Apa perbedaan utama Infak dengan Zakat?", o: ["Infak harus 2.5%", "Infak tidak ada nishab", "Zakat itu sukarela", "Infak hanya untuk emas"], a: 1 },
    { q: "Sedekah non-materi yang paling ringan adalah...", o: ["Membangun sekolah", "Memberi uang", "Tersenyum ramah", "Membeli baju"], a: 2 },
    { q: "Mengeluarkan sebagian harta untuk kepentingan umum disebut...", o: ["Zakat Fitrah", "Hadiah", "Infak", "Pajak"], a: 2 },
    { q: "Hukum asal memberikan sedekah adalah...", o: ["Wajib", "Haram", "Sunnah", "Makruh"], a: 2 },
    { q: "Sedekah yang pahalanya tidak putus setelah wafat disebut...", o: ["Sedekah Fitrah", "Sedekah Jariyah", "Hadiah", "Zakat Mal"], a: 1 },

    // Seputar Hadiah & Hikmah
    { q: "Pemberian karena adanya suatu prestasi atau kebaikan disebut...", o: ["Zakat", "Sogokan", "Hadiah", "Iuran"], a: 2 },
    { q: "Mana hikmah dari perilaku berbagi?", o: ["Menjadi pamer", "Menghapus pahala", "Mendidik diri tidak kikir", "Menghabiskan harta"], a: 2 },
    { q: "Tangan di atas lebih baik daripada tangan di bawah, artinya...", o: ["Meminta lebih baik", "Memberi lebih baik", "Berdiam diri lebih baik", "Menabung lebih baik"], a: 1 },
    { q: "Hukum memberikan Hadiah adalah...", o: ["Wajib", "Sunnah", "Haram", "Makruh"], a: 1 },
    { q: "Nishab zakat emas adalah seberat...", o: ["85 gram", "50 gram", "10 gram", "100 gram"], a: 0 },

    // Tambahan Materi Kelas 5
    { q: "Zakat yang bertujuan mensucikan jiwa adalah...", o: ["Zakat Mal", "Zakat Fitrah", "Infak", "Sedekah"], a: 1 },
    { q: "Orang yang baru masuk Islam dan berhak terima zakat disebut...", o: ["Amil", "Mualaf", "Riqab", "Fisabilillah"], a: 1 },
    { q: "Berapa kadar zakat mal untuk harta simpanan (emas/uang)?", o: ["10%", "5%", "2.5%", "1%"], a: 2 },
    { q: "Muzakki adalah istilah untuk...", o: ["Penerima zakat", "Pemberi zakat", "Pengumpul zakat", "Penulis zakat"], a: 1 },
    { q: "Menyingkirkan batu di jalan termasuk...", o: ["Zakat", "Hadiah", "Sedekah", "Haul"], a: 2 }
];