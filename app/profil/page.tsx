"use client";

import { useDesa } from "@/lib/desa-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ImageCarousel } from "@/components/image-carousel";
import Image from "next/image";
import { Users } from "lucide-react";
import { Navbar } from "@/components/navbar";

export default function ProfilPage() {
  const { data } = useDesa();

  // Data untuk carousel profil desa
  const profileImages = [
    {
      id: "1",
      src: "/sawah.jpg",
      alt: "Kantor Desa Bandar Khalifah",
      title: "Sawah ",
      description: "Pemandangan Sawah Dikampung Desa Bandar Khalifah",
    },
    {
      id: "2",
      src: "/desa.jpg",
      alt: "Kegiatan Masyarakat",
      title: "Masyarakat",
      description: "Foto Kumpulan Masyarakat Desa Bandar Khalifah",
    },
    {
      id: "3",
      src: "/sawah1.jpg",
      alt: "pemandangan sawah",
      title: "Pemandangan Sawah",
      description: "Pemandangan Sawah Didesa Bandar Khalifah",
    },
  ];

  return (
    <div className="min-h-screen ">
      <div className="pb-20">
        <Navbar></Navbar>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Profil {data.nama}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {data.deskripsi}
          </p>

          <div className="mt-8 bg-green-50 rounded-lg p-6 max-w-md mx-auto">
            <div className="flex items-center justify-center gap-3">
              <Users className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-sm text-gray-600">Jumlah Penduduk</p>
                <p className="text-3xl font-bold text-green-600">
                  {data.jumlahPenduduk.toLocaleString("id-ID")}
                </p>
                <p className="text-xs text-gray-500">Jiwa</p>
              </div>
            </div>
          </div>
        </div>

        {/* Image Carousel */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Galeri Profil Desa
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Lihat berbagai fasilitas dan keindahan desa kami melalui galeri
              foto berikut
            </p>
          </div>
          <ImageCarousel
            images={profileImages}
            autoPlay={true}
            interval={4000}
            showControls={true}
            showIndicators={true}
            className="max-w-4xl mx-auto"
          />
        </div>

        {/* Visi Misi */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-green-600">Visi</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 text-lg leading-relaxed">
                {data.visi}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-blue-600">Misi</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {data.misi.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5">
                      {index + 1}
                    </span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Sejarah */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl text-purple-600 flex items-center gap-3">
              <span className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                📚
              </span>
              Sejarah Desa
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 text-lg leading-relaxed text-justify">
                {data.sejarah}
              </p>
            </div>

            {/* Timeline singkat */}
          </CardContent>
        </Card>

        {/* Struktur Organisasi */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Struktur Organisasi
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.struktur.map((person) => (
              <Card
                key={person.id}
                className="text-center hover:shadow-lg transition-shadow"
              >
                <CardContent className="pt-6">
                  <div className="relative w-32 h-32 mx-auto mb-4">
                    <Image
                      src={person.foto}
                      alt={person.nama}
                      fill
                      className="rounded-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {person.nama}
                  </h3>
                  <p className="text-green-600 font-semibold">
                    {person.jabatan}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
