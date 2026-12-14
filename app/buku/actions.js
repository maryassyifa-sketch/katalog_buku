"use server";
// app/buku/actions.js — Server Actions untuk MENGUBAH data buku
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import db from "@/lib/db";

// Dipakai form tambah DAN form ubah buku
export async function simpanBuku(stateSebelumnya, formData){
    // 1. Ambil isian form. Semua isian form selalu berupa TEKS.
    const nilai = {
        id: formData.get("id"),
        judul: formData.get("judul").trim(),
        penulis: formData.get("penulis").trim(),
        tahun: formData.get("tahun").trim(),
        harga: formData.get("harga").trim(),
        kategori_id: formData.get("kategori_id"),
    };

    // 2. Periksa setiap kolom. Semua pesan galat dikumpulkan dalam satu objek.

const galat = {};

if (nilai.judul === "") galat.judul = "Judul wajib diiisi";
else if (nilai.judul.length > 150) galat.judul = "Judul maksimal 150 kata";

if (nilai.penulis === "") galat.penulis = "Penulis wajib isi.";
else if (nilai.penulis.length > 100) galat.penulis = "Penuls maksimal 100 kata.";

const tahun = Number(nilai.tahun);
const tahunIni = new Date().getFullYear();
if (nilai.tahun === "" || !Number.isInteger(tahun) || tahun < 100 || tahun > tahunIni) {
    galat.tahun = `Tahun harus bilangan Bulat antara 1000 dan ${tahunIni}.`;
}
const harga = Number(nilai.harga);
if (nilai.harga === "" || Number.isNaN(harga) || harga < 0 || harga >= 1000000000) {
    galat.harga = "Harga harus angaka 0 sampai 99.999.999,99.";
} 
if (nilai.kategori_id === "") galat.kategori_id = "Kategori wajib disii.";

if (Object.keys(galat).length > 0){
    return {galat, nilai};
}

// 3. Simpan ke database
const data = [nilai.judul, nilai.penulis, tahun, harga, nilai.kategori_id];
try {
    if (nilai.id){
        await db.query(
            "UPDATE buku SET judul = ?, penulis = ?, tahun = ?, harga = ?, kategori_id = ? WHERE id = ?",
            [...data, nilai.id]
        );
    } else {
        await db.query(
            "INSERT INTO buku (judul, penulis, tahun, harga, kategori_id) VALUES (?, ?, ?, ?, ?)", 
            data
        );
    }
} catch (error) {
    if (error.code === "ER_NO_REFERENCED_ROW_2") {
        return {galat: {kategori_id: "Kategori tidal ditemukan. muat ulang halaman." }, nilai };
    }
    throw error;
}

// 4. Perbarui halaman yang menampilkan buku, lalu kembali ke daftar
revalidatePath("/buku");
revalidatePath("/kategori");
redirect("/buku");
}
export async function hapusBuku(stateSebelumnya, formData){
    const id = formData.get("id");
    await db.query("DELETE FROM buku WHERE id = ?", [id]);

    revalidatePath("/buku");
    revalidatePath("/kategori");
    return { galat: "" };
}
