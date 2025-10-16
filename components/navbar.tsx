"use client"

import Link from "next/link"

export function Navbar() {
  return (
    <nav className="w-full bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        <Link href="/" className="font-semibold text-gray-900">
          Desa
        </Link>
        <div className="flex items-center gap-4 text-sm text-gray-700">
          <Link href="/profil">Profil</Link>
          <Link href="/sumber-daya-alam">SDA</Link>
          <Link href="/layanan">Layanan</Link>
          <Link href="/agenda">Agenda</Link>
          <Link href="/galeri">Galeri</Link>
          <Link href="/kontak">Kontak</Link>
          <Link href="/penduduk">Penduduk</Link>
          <Link href="/admin">Admin</Link>
        </div>
      </div>
    </nav>
  )
}
