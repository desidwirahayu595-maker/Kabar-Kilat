
export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  publishedAt: string;
  imageUrl: string;
  imageHint: string;
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: '1',
    title: 'Transformasi Digital: Indonesia Menuju Pusat AI di Asia Tenggara',
    excerpt: 'Pemerintah Indonesia terus mendorong adopsi kecerdasan buatan (AI) di berbagai sektor untuk meningkatkan daya saing ekonomi digital.',
    content: `Jakarta – Indonesia sedang berada di jalur yang tepat untuk menjadi pusat pengembangan Kecerdasan Buatan (AI) di Asia Tenggara. Berbagai inisiatif strategis telah diluncurkan, mulai dari pengembangan talenta digital hingga penyediaan infrastruktur pendukung yang mumpuni.

Menteri Komunikasi dan Informatika menyatakan bahwa sinergi antara pemerintah, akademisi, dan sektor swasta menjadi kunci keberhasilan transformasi ini. "Kita tidak hanya ingin menjadi konsumen teknologi, tetapi juga produsen solusi berbasis AI yang relevan dengan kebutuhan lokal dan global," ujarnya dalam forum teknologi nasional kemarin.

Hingga saat ini, sektor perbankan, kesehatan, dan pertanian menjadi yang paling progresif dalam mengadopsi AI. Di bidang kesehatan, AI membantu diagnosis dini penyakit melalui analisis citra medis, sementara di bidang pertanian, teknologi ini digunakan untuk optimasi masa tanam dan panen. Tantangan utama yang dihadapi saat ini adalah pemerataan infrastruktur internet cepat dan peningkatan literasi digital di seluruh pelosok negeri.`,
    category: 'Teknologi',
    author: 'Andi Pratama',
    publishedAt: '2024-05-20T10:00:00Z',
    imageUrl: 'https://picsum.photos/seed/tech1/800/600',
    imageHint: 'technology robot'
  },
  {
    id: '2',
    title: 'Timnas Indonesia Siap Hadapi Kualifikasi Piala Dunia di Gelora Bung Karno',
    excerpt: 'Persiapan Tim Garuda semakin intensif menjelang laga krusial melawan tim papan atas Asia pekan depan.',
    content: `Jakarta – Gelora Bung Karno (GBK) bersiap menyambut ribuan pendukung fanatik Tim Nasional Indonesia dalam laga lanjutan kualifikasi Piala Dunia. Pelatih Shin Tae-yong menyatakan bahwa kondisi fisik dan mental para pemain saat ini berada dalam level yang sangat baik.

Beberapa pemain kunci yang merumput di liga-liga Eropa juga telah bergabung dalam pemusatan latihan. Fokus utama latihan beberapa hari terakhir adalah koordinasi lini pertahanan dan efektivitas penyelesaian akhir di depan gawang.

"Kami tahu lawan kami sangat kuat, namun bermain di kandang sendiri memberikan motivasi ekstra. Kami akan berjuang habis-habisan untuk mengamankan tiga poin," tegas kapten tim dalam konferensi pers sore tadi. Laga ini diprediksi akan menjadi salah satu pertandingan paling bersejarah bagi sepak bola Indonesia modern.`,
    category: 'Olahraga',
    author: 'Budi Santoso',
    publishedAt: '2024-05-20T08:30:00Z',
    imageUrl: 'https://picsum.photos/seed/sport1/800/600',
    imageHint: 'stadium football'
  },
  {
    id: '3',
    title: 'Ekonomi Kreatif Jadi Tulang Punggung Baru Indonesia',
    excerpt: 'Kontribusi sektor ekonomi kreatif terhadap PDB nasional terus menunjukkan tren positif pasca-pandemi.',
    content: `Denpasar – Sektor ekonomi kreatif di Indonesia semakin membuktikan ketangguhannya. Berdasarkan data terbaru, sektor ini kini menyumbang lebih dari 7% terhadap Produk Domestik Bruto (PDB) nasional. Fokus utama saat ini adalah pemberdayaan UMKM berbasis kearifan lokal yang mampu menembus pasar internasional.

Menteri Pariwisata dan Ekonomi Kreatif menekankan pentingnya hak kekayaan intelektual (HAKI) sebagai aset berharga bagi para pelaku kreatif. Program inkubasi dan pendampingan terus diperluas untuk mencakup sektor kriya, kuliner, dan desain grafis yang menjadi primadona ekspor.

Inovasi digital juga berperan besar dalam memperpendek rantai pasok dan memperluas jangkauan pasar. Dengan dukungan platform e-commerce, produk-produk lokal dari desa terpencil sekalipun kini bisa dipesan oleh konsumen di mancanegara.`,
    category: 'Ekonomi',
    author: 'Citra Dewi',
    publishedAt: '2024-05-19T15:45:00Z',
    imageUrl: 'https://picsum.photos/seed/econ1/800/600',
    imageHint: 'business craft'
  },
  {
    id: '4',
    title: 'Gaya Hidup Sehat: Tren Konsumsi Pangan Lokal Organik Meningkat',
    excerpt: 'Masyarakat perkotaan mulai beralih ke pola makan sehat dengan mengandalkan bahan pangan organik hasil petani lokal.',
    content: `Bandung – Kesadaran akan kesehatan meningkat tajam di kalangan masyarakat urban. Hal ini terlihat dari menjamurnya pasar tani dan komunitas pendukung pertanian organik di kota-kota besar. Pola makan berbasis tanaman (plant-based) dan pengurangan konsumsi gula olahan menjadi tren utama tahun ini.

Para ahli gizi menyarankan konsumsi bahan pangan lokal seperti singkong, ubi ungu, dan berbagai jenis sayuran hijau yang kaya akan antioksidan. Selain lebih segar karena tidak melalui proses pengiriman yang lama, memilih pangan lokal juga membantu menyejahterakan petani kecil di sekitar wilayah kota.

Beberapa restoran di Bandung kini mulai menerapkan konsep 'Farm to Table', di mana bahan makanan yang disajikan diambil langsung dari kebun mereka sendiri atau mitra petani lokal dalam radius 50 kilometer.`,
    category: 'Gaya Hidup',
    author: 'Dian Sastro',
    publishedAt: '2024-05-19T12:20:00Z',
    imageUrl: 'https://picsum.photos/seed/life1/800/600',
    imageHint: 'healthy food'
  },
  {
    id: '5',
    title: 'Pilkada Serentak 2024: KPU Pastikan Kesiapan Logistik Mencapai 90%',
    excerpt: 'Menjelang pemungutan suara serentak, KPU daerah terus melakukan sinkronisasi data dan pengadaan surat suara.',
    content: `Jakarta – Komisi Pemilihan Umum (KPU) memberikan pembaruan terkait persiapan Pemilihan Kepala Daerah (Pilkada) serentak yang akan digelar tahun ini. Hingga saat ini, distribusi logistik utama seperti kotak suara dan surat suara telah mencapai hampir seluruh wilayah tingkat provinsi.

Tantangan geografis masih menjadi kendala utama dalam pendistribusian di wilayah Indonesia Timur. Namun, dengan bantuan TNI dan Polri, KPU optimistis seluruh logistik akan tiba tepat waktu di Tempat Pemungutan Suara (TPS) paling terpencil sekalipun.

Masyarakat diimbau untuk memastikan diri telah terdaftar dalam Daftar Pemilih Tetap (DPT) dan mengikuti proses demokrasi ini dengan damai serta menghindari penyebaran berita bohong (hoaks).`,
    category: 'Politik',
    author: 'Eko Wijaya',
    publishedAt: '2024-05-18T09:15:00Z',
    imageUrl: 'https://picsum.photos/seed/pol1/800/600',
    imageHint: 'vote city'
  },
  {
    id: '6',
    title: 'Hutan Mangrove: Benteng Alami Indonesia Menghadapi Perubahan Iklim',
    excerpt: 'Program restorasi mangrove nasional ditargetkan mampu memulihkan jutaan hektar lahan pesisir yang rusak.',
    content: `Surabaya – Hutan mangrove di sepanjang pesisir Indonesia memegang peranan vital dalam mitigasi dampak perubahan iklim global. Sebagai penyerap karbon yang sangat efektif, mangrove juga berfungsi sebagai pemecah gelombang alami dan tempat berkembang biak berbagai biota laut.

Pemerintah melalui Badan Restorasi Gambut dan Mangrove (BRGM) terus menggalakkan penanaman kembali di wilayah-wilayah kritis. Melibatkan masyarakat pesisir dalam pengelolaan mangrove terbukti menjadi metode yang paling berkelanjutan.

"Mangrove bukan hanya soal lingkungan, tapi juga soal ekonomi pesisir. Hutan mangrove yang sehat akan menarik ekowisata dan meningkatkan hasil tangkapan nelayan," jelas seorang aktivis lingkungan dalam sebuah lokakarya konservasi pesisir.`,
    category: 'Lingkungan',
    author: 'Fajar Shiddiq',
    publishedAt: '2024-05-18T14:40:00Z',
    imageUrl: 'https://picsum.photos/seed/env1/800/600',
    imageHint: 'nature mangrove'
  },
  {
    id: '7',
    title: 'Industri Film Lokal Berkembang Pesat, Tembus Festival Internasional',
    excerpt: 'Karya sineas muda Indonesia semakin mendapatkan apresiasi di panggung global lewat narasi yang kuat dan unik.',
    content: `Yogyakarta – Kebangkitan industri film Indonesia terus berlanjut. Tahun ini, beberapa film karya sineas lokal berhasil masuk dalam jajaran kompetisi utama di festival film bergengsi dunia. Keberanian mengangkat isu-isu sosial dengan pendekatan estetika yang segar menjadi nilai tambah tersendiri.

Dukungan dari penonton dalam negeri juga sangat luar biasa, dengan beberapa judul film mencapai jutaan penonton dalam waktu singkat. Hal ini memberikan optimisme bagi para investor untuk terus mendanai proyek-proyek film berkualitas tinggi.

Pusat-pusat kreatif di kota-kota seperti Yogyakarta dan Jakarta menjadi inkubator bagi talenta-talenta baru di bidang penyutradaraan, penulisan skenario, hingga efek visual. Sinergi yang kuat dalam ekosistem perfilman ini diharapkan mampu menjadikan film Indonesia sebagai pemain utama di pasar Asia.`,
    category: 'Hiburan',
    author: 'Gita Savitri',
    publishedAt: '2024-05-17T20:10:00Z',
    imageUrl: 'https://picsum.photos/seed/ent1/800/600',
    imageHint: 'movie cinema'
  }
];
