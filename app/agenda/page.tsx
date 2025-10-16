"use client";

import { useState } from "react";
import { useDesa } from "@/lib/desa-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Phone,
  Search,
  Filter,
  CalendarDays,
  User,
  Building,
  Heart,
  GraduationCap,
  MessageSquare,
  Stethoscope,
} from "lucide-react";
import { Navbar } from "@/components/navbar";

const categoryIcons = {
  Rapat: Building,
  Budaya: Heart,
  Pelatihan: GraduationCap,
  Sosial: Users,
  Kesehatan: Stethoscope,
  Musyawarah: MessageSquare,
};

const categoryColors = {
  Rapat: "bg-blue-100 text-blue-800 border-blue-200",
  Budaya: "bg-purple-100 text-purple-800 border-purple-200",
  Pelatihan: "bg-green-100 text-green-800 border-green-200",
  Sosial: "bg-orange-100 text-orange-800 border-orange-200",
  Kesehatan: "bg-red-100 text-red-800 border-red-200",
  Musyawarah: "bg-yellow-100 text-yellow-800 border-yellow-200",
};

const statusColors = {
  "akan-datang": "bg-green-100 text-green-800",
  berlangsung: "bg-blue-100 text-blue-800",
  selesai: "bg-gray-100 text-gray-800",
};

export default function AgendaPage() {
  const { data } = useDesa();
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("Semua");

  const categories = [
    "Semua",
    ...Array.from(new Set(data.agenda.map((item) => item.kategori))),
  ];
  const months = [
    "Semua",
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  const filteredAgenda = data.agenda.filter((item) => {
    const matchesCategory =
      selectedCategory === "Semua" || item.kategori === selectedCategory;
    const matchesSearch =
      item.judul.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.deskripsi.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.lokasi.toLowerCase().includes(searchTerm.toLowerCase());

    let matchesMonth = true;
    if (selectedMonth !== "Semua") {
      const itemMonth = new Date(item.tanggal).getMonth();
      const selectedMonthIndex = months.indexOf(selectedMonth) - 1;
      matchesMonth = itemMonth === selectedMonthIndex;
    }

    return (
      matchesCategory &&
      matchesSearch &&
      matchesMonth &&
      item.status === "akan-datang"
    );
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getTimeUntilEvent = (dateString: string) => {
    const now = new Date();
    const eventDate = new Date(dateString);
    const diffTime = eventDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return "Sudah berlalu";
    if (diffDays === 0) return "Hari ini";
    if (diffDays === 1) return "Besok";
    if (diffDays < 7) return `${diffDays} hari lagi`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} minggu lagi`;
    return `${Math.floor(diffDays / 30)} bulan lagi`;
  };

  // Sort agenda by date
  const sortedAgenda = filteredAgenda.sort(
    (a, b) => new Date(a.tanggal).getTime() - new Date(b.tanggal).getTime()
  );

  return (
    <div className="min-h-screen ">
      <div className="pb-17">
        <Navbar></Navbar>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold mb-4">
            <CalendarDays className="w-4 h-4 mr-2" />
            Agenda Desa
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Agenda Kegiatan
            <span className="block text-blue-600">{data.nama}</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Jangan lewatkan berbagai kegiatan menarik dan penting yang akan
            berlangsung di desa kami. Mari berpartisipasi aktif dalam setiap
            agenda untuk kemajuan bersama.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-blue-50 to-blue-100">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <CalendarDays className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-blue-600 mb-1">
              {data.agenda.length}
            </h3>
            <p className="text-gray-600 font-medium">Total Agenda</p>
          </Card>

          <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-green-50 to-green-100">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-green-600 mb-1">
              {
                data.agenda.filter((item) => item.status === "akan-datang")
                  .length
              }
            </h3>
            <p className="text-gray-600 font-medium">Akan Datang</p>
          </Card>

          <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-purple-50 to-purple-100">
            <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-purple-600 mb-1">
              {categories.length - 1}
            </h3>
            <p className="text-gray-600 font-medium">Kategori</p>
          </Card>

          <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-orange-50 to-orange-100">
            <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-orange-600 mb-1">
              {new Date().toLocaleDateString("id-ID", { month: "long" })}
            </h3>
            <p className="text-gray-600 font-medium">Bulan Ini</p>
          </Card>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-12">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Cari agenda kegiatan..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12 text-lg"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-gray-500" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-gray-500" />
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {months.map((month) => (
                    <option key={month} value={month}>
                      {month}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Agenda Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {sortedAgenda.map((agenda) => {
            const IconComponent =
              categoryIcons[agenda.kategori as keyof typeof categoryIcons] ||
              Calendar;
            const categoryColor =
              categoryColors[agenda.kategori as keyof typeof categoryColors] ||
              "bg-gray-100 text-gray-800 border-gray-200";

            return (
              <Card
                key={agenda.id}
                className="hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden group"
              >
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    src={agenda.gambar || "/placeholder.svg"}
                    alt={agenda.judul}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <Badge className={`${categoryColor} border`}>
                      <IconComponent className="w-3 h-3 mr-1" />
                      {agenda.kategori}
                    </Badge>
                    <Badge className={statusColors[agenda.status]}>
                      {agenda.status === "akan-datang"
                        ? "Akan Datang"
                        : agenda.status}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-2">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">
                        {new Date(agenda.tanggal).getDate()}
                      </div>
                      <div className="text-xs text-gray-600 uppercase">
                        {new Date(agenda.tanggal).toLocaleDateString("id-ID", {
                          month: "short",
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm text-blue-600 font-semibold">
                      {getTimeUntilEvent(agenda.tanggal)}
                    </div>
                  </div>
                  <CardTitle className="text-xl leading-tight group-hover:text-blue-600 transition-colors">
                    {agenda.judul}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-gray-600 leading-relaxed line-clamp-3">
                    {agenda.deskripsi}
                  </p>

                  <div className="grid grid-cols-1 gap-3">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Calendar className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {formatDate(agenda.tanggal)}
                        </p>
                        <p className="text-gray-500">{agenda.waktu}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <MapPin className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {agenda.lokasi}
                        </p>
                        <p className="text-gray-500">Lokasi Kegiatan</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                        <User className="w-4 h-4 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {agenda.penyelenggara}
                        </p>
                        <p className="text-gray-500">Penyelenggara</p>
                      </div>
                    </div>

                    {agenda.peserta && (
                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                          <Users className="w-4 h-4 text-orange-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {agenda.peserta}
                          </p>
                          <p className="text-gray-500">Target Peserta</p>
                        </div>
                      </div>
                    )}

                    {agenda.kontak && (
                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                          <Phone className="w-4 h-4 text-red-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {agenda.kontak}
                          </p>
                          <p className="text-gray-500">
                            Informasi Lebih Lanjut
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {sortedAgenda.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Tidak ada agenda ditemukan
            </h3>
            <p className="text-gray-600">
              Coba ubah kata kunci pencarian atau filter yang dipilih
            </p>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">
            Jangan Lewatkan Agenda Penting!
          </h2>
          <p className="text-xl mb-6 max-w-2xl mx-auto">
            Ikuti terus perkembangan agenda kegiatan desa dan berpartisipasilah
            aktif untuk kemajuan bersama
          </p>
        </div>
      </div>
    </div>
  );
}
