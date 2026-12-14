// Koneksi ke database MYSQL (dipakai bersama oleh semua halaman)
import mysql from "mysql2/promise";

//pool = kumpulan koneksi yang siap dipakai, jadi tidak perlu membuka koneksi baru setiap query
//globalThis.pool dipakai saat npm run dev, pool tidak dibuat ulan setiap berkasi disimpan

const pool =
globalThis.pool ??
mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

globalThis.pool = pool;

export default pool;

