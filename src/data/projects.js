export const projects = [
  {
    id: "skinscan",
    name: "SkinScan",
    category: "Aplikasi Mobile dan Web",
    description:
      "Sistem klasifikasi penyakit kulit menggunakan model CNN ResNet50 dengan teknik penyesuaian lanjutan.",
    technologies: [
      "Laravel",
      "Python Flask",
      "MySQL",
      "React Native",
      "TensorFlow",
    ],
    images: ["/tampilanawalklasifikasi.png", "/gambarprediksi.png"],
    thumbnail: "skin",
    status: "Proyek Lokal",
    demoUrl: "",
    sourceUrl: "https://github.com/MSururunAmin/skin-classification",
    localUrl: "http://localhost:3000",
    purpose:
      "Membantu pengguna mengenali kemungkinan kondisi kulit melalui klasifikasi gambar dan menyajikan informasi yang mudah dipahami.",
    features: [
      "Unggah gambar kulit",
      "Klasifikasi kondisi kulit dengan model CNN",
      "Riwayat hasil prediksi",
      "Tampilan responsif untuk web dan aplikasi",
    ],
    challenges:
      "Menjembatani kinerja model pembelajaran mesin dengan kebutuhan pengalaman pengguna yang cepat dan konsisten.",
    solution:
      "Menggunakan Flask sebagai API inferensi, merancang alur unggah yang sederhana, serta mengelola hasil prediksi melalui layanan Laravel.",
  },
  {
    id: "umkm-marketplace",
    name: "Lokapasar UMKM",
    category: "Perdagangan Daring / Lokapasar",
    description:
      "Platform lokapasar untuk membantu UMKM mengelola produk, toko, dan transaksi.",
    technologies: ["Laravel", "Next.js", "MySQL", "Midtrans"],
    images: ["/gambarUMKM.png"],
    thumbnail: "market",
    status: "Proyek Lokal",
    demoUrl: "",
    sourceUrl: "https://github.com/MSururunAmin/UMKM",
    localUrl: "http://localhost:3001",
    purpose:
      "Menjadi sarana digital bagi UMKM untuk mengelola katalog, toko, pesanan, dan pembayaran dalam satu platform.",
    features: [
      "Manajemen produk dan toko",
      "Keranjang belanja",
      "Penyelesaian pesanan dan pembayaran",
      "Riwayat transaksi",
    ],
    challenges:
      "Memastikan proses belanja, sinkronisasi data, dan integrasi pembayaran mudah dipahami penjual maupun pembeli.",
    solution:
      "Memisahkan antarmuka Next.js dan layanan Laravel, dengan API terstruktur serta integrasi pembayaran Midtrans.",
  },
  {
    id: "furniture-website",
    name: "Situs Furnitur",
    category: "Perdagangan Daring / Profil Perusahaan",
    description:
      "Situs penjualan furnitur dengan fitur pengelolaan produk dan artikel.",
    technologies: ["Laravel", "React", "MySQL"],
    images: ["/gambarfurniture.png"],
    thumbnail: "furniture",
    status: "Proyek Lokal",
    demoUrl: "",
    sourceUrl: "https://github.com/MSururunAmin/Furniture",
    localUrl: "http://localhost:3002",
    purpose:
      "Menampilkan katalog furnitur secara profesional sekaligus menyediakan pengelolaan konten untuk administrator.",
    features: [
      "Katalog dan detail produk",
      "Manajemen kategori",
      "Pengelolaan artikel",
      "Panel administrasi",
    ],
    challenges:
      "Menyatukan tampilan katalog bergaya editorial dengan sistem pengelolaan konten yang mudah digunakan.",
    solution:
      "Membangun antarmuka React yang terpisah dari layanan Laravel serta menyusun struktur data produk dan artikel secara konsisten.",
  },
  {
    id: "desain-rumah",
    name: "Desain Rumah",
    category: "Arsitektur / Desain Interior",
    description:
      "Situs layanan desain arsitektur dan interior untuk membantu merencanakan hunian dari konsep hingga visualisasi.",
    technologies: [],
    images: ["/Desain.png"],
    thumbnail: "design",
    status: "Demo Tersedia",
    demoUrl: "https://desain-rumah-inky.vercel.app/",
    sourceUrl: "https://github.com/MSururunAmin/DesainRumah",
    purpose:
      "Membantu pengunjung mendapatkan inspirasi dan berkonsultasi untuk mewujudkan desain rumah yang sesuai.",
    features: [
      "Informasi layanan arsitektur dan interior",
      "Portofolio desain",
      "Konsultasi desain",
    ],
  },
  {
    id: "diskominfo",
    name: "Layanan Aptika Diskominfo",
    category: "Layanan Digital / Pemerintahan",
    description:
      "Layanan digital Diskominfo Kabupaten Semarang untuk mengajukan kebutuhan teknologi informasi dan memantau status permohonan.",
    technologies: [],
    images: ["/gambarkominfo.png"],
    thumbnail: "diskominfo",
    status: "Proyek Lokal",
    demoUrl: "",
    sourceUrl: "https://github.com/MSururunAmin/magang_kominfo",
    purpose:
      "Memudahkan pengguna mengajukan kebutuhan teknologi informasi dan memantau proses permohonan melalui satu layanan.",
    features: [
      "Pencarian permohonan berdasarkan nama atau kode",
      "Pelacakan status permohonan",
      "Akses ke pusat bantuan dan informasi layanan",
    ],
  },
];
