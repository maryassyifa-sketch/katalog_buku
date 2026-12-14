import Link from "next/link";
import "./globals.css";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Katalog Buku",
};

export default function RootLayout({ children }){
  return (
    <html lang = "id">
      <body>
        <nav className="menu">
          <Link href='/' className="logo">Katalog Buku</Link>
          <Link href='/buku' className="Buku">Katalog Buku</Link>
          <Link href='/kategori' className="Kategori">Kategori</Link>
          <Link href='/tentang' className="Tentang">Tentang</Link>
        </nav>
        <main className="isi">{children}</main>
      </body>
    </html>
  );
}