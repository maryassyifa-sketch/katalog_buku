"use client";
// components/FormBuku.js — form tambah/ubah buku, dengan combobox kategori
import { useActionState } from "react";
import Link from "next/link"
import { simpanBuku } from "@/app/buku/actions";

// daftarKategori dikirim dari halaman (Server Component) yang membacanya dari MySQL
// buku kosong = form tambah; buku berisi = form ubah
export default function FormBuku({daftarKategori, buku}){
    const [state, formAction, sedangProses] = useActionState(simpanBuku, {});

    // Nilai awal kolom: isian terakhir (bila tadi ada galat), atau data buku (saat ubah), atau kosong
    const awal = state.nilai ?? buku ?? {};
    const galat = state.galat ?? {};

    return (
        <form action={formAction} className="form">
            <input type="hidden" name="id" defaultValue={buku?.id}/>
            
            <label htmlFor="judul">Judul</label>
            <input id="judul" name="judul" defaultValue={awal.judul}/>
            {galat.judul && <p className="galat">{galat.judul}</p>}

            <label htmlFor="penulis">Penulis</label>
            <input id="penulis" name="penulis" defaultValue={awal.penulis}/>
            {galat.penulis && <p className="galat">{galat.penulis}</p>}
            
            <label htmlFor="tahun">Tahun</label>
            <input id="tahun" name="tahun" type="number" defaultValue={awal.tahun}/>
            {galat.tahun && <p className="galat">{galat.tahun}</p>}

            <label htmlFor="harga">Harga</label>
            <input id="harga" name="harga" type="number" defaultValue={awal.harga}/>
            {galat.harga && <p className="galat">{galat.harga}</p>}

            <label htmlFor="kategori_id">Kategori</label>
            {/* key: combobox dibuat ulang bila pilihan awalnya berubah, agar pilihan tidak hilang
            setelah form dikirim dan ditolak (lihat penjelasan di modul) */}
            <select
            id="kategori_id"
            name="kategori_id"
            key={awal.kategori_id}
            defaultValue={awal.kategori_id ?? ""}
            >
            <option value="">--- Pilih Kategori ---</option>
            {daftarKategori.map((k) => (
                <option key={k.id} value={k.id}>
                    {k.nama}
                </option>
            ))}    
            </select> 
            {galat.kategori_id && <p className="galat">{galat.kategori_id}</p>}
            
            <div className="tombol-form">
                <button type="submit" className="tombol" disabled={sedangProses}>
                    {sedangProses ? "Menyimpan..." : "Simpan"}
                </button>
                <Link href="/buku" className="tombol tombol-abu">
                Batal
                </Link>
            </div>
        </form>
    );
}