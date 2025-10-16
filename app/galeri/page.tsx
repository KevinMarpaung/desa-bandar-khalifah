"use client";

import { useState } from "react";
import { useDesa } from "@/lib/desa-context";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Navbar } from "@/components/navbar";

export default function GaleriPage() {
  const { data } = useDesa();
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const categories = [
    "Semua",
    ...Array.from(new Set(data.galeri.map((item) => item.kategori))),
  ];

  const filteredGaleri =
    selectedCategory === "Semua"
      ? data.galeri
      : data.galeri.filter((item) => item.kategori === selectedCategory);

  return (
    <div className="min-h-screen ">
      <div className="pb-17">
        <Navbar></Navbar>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Galeri Desa</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Dokumentasi kegiatan dan keindahan desa dalam gambar
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="rounded-full"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredGaleri.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-square overflow-hidden rounded-lg bg-gray-100 hover:shadow-lg transition-all duration-300"
            >
              <Image
                src={item.gambar || "/placeholder.svg"}
                alt={item.judul}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-end">
                <div className="p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-semibold text-lg">{item.judul}</h3>
                  <p className="text-sm opacity-90">{item.kategori}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredGaleri.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              Tidak ada gambar dalam kategori ini.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
