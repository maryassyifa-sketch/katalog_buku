import KartuMenu from "@/components/KartuMenu";

export default function Beranda(){
  return (
    <div>
      <h1>Selamat datang di Katalog Buku</h1>
      <p>Aplikasi sederhana untuk mencatat buku dan kategorinya.</p>

      <div className="daftar-kartu">
        <KartuMenu judul="Buku" keterangan="Lihat, tambah, ubah dan hapus buku." alamat="/buku"/>
        <KartuMenu judul="Kategori" keterangan="Kelola Kategori buku." alamat="/kategori"/>
        <KartuMenu judul="Tentang" keterangan="Informasi tentang buku." alamat="/tentang"/>
      </div>
    </div>
  );
}