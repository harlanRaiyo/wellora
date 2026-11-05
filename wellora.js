const dataBerita = [
  {
    id: 1,
    gambar: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    judul: "5 Langkah Memulai Pola Makan Sehat Tanpa Diet Menyiksa",
    deskripsi:
      "Pelajari cara menyeimbangkan porsi karbohidrat, protein, dan serat harian secara bertahap tanpa perlu rasa lapar berlebihan.",
    isi: "DOM (Document Object Model) merupakan struktur yang memungkinkan JavaScript mengakses dan mengubah elemen HTML. Dengan DOM, kita dapat mengubah teks, warna, gambar, serta menambahkan interaksi pada halaman website. Contohnya adalah membuat tombol yang dapat mengubah teks ketika diklik.",
  },
  {
    id: 2,
    gambar: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    judul: "Berapa Langkah Kaki yang Sebenarnya Dibutuhkan Tubuh ?",
    deskripsi: "Kupas tuntas mitos 10.000 langkah dan fakta ilmiah tentang kebutuhan gerak harian untuk menjaga kesehatan jantung dan stamina.",
    isi: "Website interaktif adalah website yang dapat merespons tindakan pengguna. Dengan menggunakan HTML, CSS, dan JavaScript, kita dapat membuat fitur seperti tombol, formulir, menu navigasi, dan animasi. Website interaktif memberikan pengalaman yang lebih menarik dan memudahkan pengguna dalam mengakses informasi.",
  },
  {
    id: 3,
    gambar: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?q=80&w=2060&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    judul: "Tidur Nyenyak Demi Produktivitas Maksimal",
    deskripsi:
      "Kualitas tidur menentukan metabolisme tubuh. Terapkan 4 kebiasaan malam ini untuk bangun dengan energi penuh keesokan hari",
    isi: "Template HTML merupakan kerangka halaman website yang dapat digunakan kembali. Dengan template, pengembang tidak perlu membuat struktur HTML dari awal untuk setiap halaman. Template juga dapat dikombinasikan dengan JavaScript untuk menampilkan konten secara dinamis sehingga proses pembuatan website menjadi lebih cepat dan efisien.",
  },
];

// Mengambil elemen template dari HTMl
const template = document.getElementById("template");
const daftarKartu = document.getElementById("daftar-kartu");

// Memastikan elemen tersedia
if (daftarKartu && template) {
  // Mengulang seluruh data berita
  dataBerita.forEach(({ id, gambar, judul, deskripsi }) => {
    // Membuat salinan template html yg akan diisi dengan data berita
    const templateClone = template.content.cloneNode(true);

    // Mengambil elemen article dari salinan template dan mengisi datanya
    const kartu = templateClone.querySelector(".kartu");
    kartu.href = `detail-berita.html?id=${id}`;

    // Mengisi data
    kartu.querySelector(".judul").textContent = judul;
    kartu.querySelector(".deskripsi").textContent = deskripsi;
    kartu.querySelector(".article-img").textContent = gambar;

    // Menambahkan kartu ke dalam daftar kartu
    daftarKartu.appendChild(kartu);
  });
}

// MENAMPILKAN DETAIL BERITA

// Mengambil elemen detai berita
const detailBerita = document.getElementById("detail-berita");