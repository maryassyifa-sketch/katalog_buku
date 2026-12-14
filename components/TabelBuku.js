"use client";
// components/TabelBuku.js — tabel buku + kotak pencarian (berjalan di browser)
import { useState } from "react";
import Link from "next/link";
import { formatRupiah } from "@/lib/format";
import TombolHapus from "./TombolHapus";
import { hapusBuku } from "@/app/buku/actions";

export default function TabelBuku({ daftarBuku }){
    const [kata, setKata] = useState("");

// hasil tidak perlu disimpan di state: cukup dihitung ulang dari daftarBuku dan kata
  const hasil = daftarBuku.filter((buku) =>
    buku.judul.toLowerCase().includes(kata.toLowerCase())
  );

return (
    <div>
        <input
        className="cari"
        placeholder="Cari judul buku..."
        value={kata}
        onChange={(e) => setKata(e.target.value)}
        />
        <table>
            <thead>
                <tr>
                    <th>Judul</th>
                    <th>Penulis</th>
                    <th>Tahun</th>
                    <th className="angka">Harga</th>
                    <th>Kategori</th>
                    <th>Aksi</th>
                </tr>
            </thead>
             <tbody>
          {hasil.map((buku) => (
            <tr key={buku.id}>
              <td>
                <Link href={`/buku/${buku.id}`}>{buku.judul}</Link>
              </td>
              <td>{buku.penulis}</td>
              <td>{buku.tahun}</td>
              <td className="angka">{formatRupiah(buku.harga)}</td>
              <td>{buku.nama_kategori}</td>
              <td>
                <div className="aksi">
                  <Link href={`/buku/${buku.id}/ubah`} className="tombol tombol-abu">
                  Ubah
                  </Link>
                  <TombolHapus id={buku.id} nama={buku.id} aksiHapus={hapusBuku}/>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
        </table>
        {hasil.length === 0 && <p> Buku tidak ditemukan.</p>}
    </div>
);x
}