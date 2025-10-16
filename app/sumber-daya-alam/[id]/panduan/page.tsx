"use client";

import { useDesa } from "@/lib/desa-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Play,
  Clock,
  Users,
  Download,
  CheckCircle,
  Star,
  FileText,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { useState } from "react";

const guides = [
  {
    id: "1",
    title: "Panduan Dasar Pengelolaan",
    description:
      "Pelajari dasar-dasar pengelolaan sumber daya yang berkelanjutan",
    duration: "30 menit",
    level: "Pemula",
    rating: 4.8,
    students: 245,
    progress: 0,
    modules: [
      "Pengenalan Sumber Daya",
      "Prinsip Pengelolaan Berkelanjutan",
      "Identifikasi Potensi",
      "Perencanaan Pengelolaan",
    ],
  },
  {
    id: "2",
    title: "Teknik Pengelolaan Lanjutan",
    description: "Teknik dan strategi pengelolaan untuk memaksimalkan hasil",
    duration: "45 menit",
    level: "Menengah",
    rating: 4.9,
    students: 189,
    progress: 0,
    modules: [
      "Analisis Kondisi Lahan",
      "Teknologi Pengelolaan Modern",
      "Monitoring dan Evaluasi",
      "Optimalisasi Hasil",
    ],
  },
  {
    id: "3",
    title: "Pengelolaan Ramah Lingkungan",
    description: "Metode pengelolaan yang menjaga kelestarian lingkungan",
    duration: "35 menit",
    level: "Menengah",
    rating: 4.7,
    students: 156,
    progress: 0,
    modules: [
      "Prinsip Ramah Lingkungan",
      "Konservasi Biodiversitas",
      "Pengelolaan Limbah",
      "Sertifikasi Organik",
    ],
  },
];

const documents = [
  {
    id: "1",
    title: "Manual Pengelolaan Lengkap",
    type: "PDF",
    size: "2.5 MB",
    downloads: 1250,
  },
  {
    id: "2",
    title: "Checklist Harian Pengelolaan",
    type: "PDF",
    size: "0.8 MB",
    downloads: 890,
  },
  {
    id: "3",
    title: "Template Laporan Monitoring",
    type: "DOCX",
    size: "1.2 MB",
    downloads: 567,
  },
];

export default function PanduanPage({ params }: any) {
  const { id } = params as { id: string };
  const { data } = useDesa();
  const sumberDaya = data.sumberDayaAlam.find((item) => item.id === params.id);

  if (!sumberDaya) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href={`/sumber-daya/${params.id}`}>
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Panduan Pengelolaan {sumberDaya.nama}
            </h1>
            <p className="text-gray-600">
              Pelajari teknik dan metode pengelolaan yang berkelanjutan
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Learning Guides */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-green-600" />
                  Panduan Pembelajaran
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {guides.map((guide) => (
                  <div
                    key={guide.id}
                    className="border rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          {guide.title}
                        </h3>
                        <p className="text-gray-600 mb-4">
                          {guide.description}
                        </p>

                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{guide.duration}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            <span>{guide.students} siswa</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span>{guide.rating}</span>
                          </div>
                          <Badge variant="outline">{guide.level}</Badge>
                        </div>

                        {guide.progress > 0 && (
                          <div className="mb-4">
                            <div className="flex items-center justify-between text-sm mb-1">
                              <span>Progress</span>
                              <span>{guide.progress}%</span>
                            </div>
                            <Progress value={guide.progress} className="h-2" />
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-medium text-gray-900 mb-2">
                        Modul Pembelajaran:
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {guide.modules.map((module, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-2 text-sm text-gray-600"
                          >
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span>{module}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Documents */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-600" />
                  Dokumen Panduan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-red-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">
                            {doc.title}
                          </h4>
                          <p className="text-sm text-gray-500">
                            {doc.type} • {doc.size} • {doc.downloads} unduhan
                          </p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Unduh
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Resource Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Informasi Sumber Daya</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {sumberDaya.nama}
                  </p>
                  <p className="text-sm text-gray-600">{sumberDaya.lokasi}</p>
                </div>
                <div className="flex gap-2">
                  <Badge variant="outline">{sumberDaya.kategori}</Badge>
                  <Badge variant="outline">Potensi {sumberDaya.potensi}</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Learning Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  Statistik Pembelajaran
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">590</div>
                  <p className="text-sm text-gray-600">Total Peserta</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">4.8</div>
                  <p className="text-sm text-gray-600">Rating Rata-rata</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">85%</div>
                  <p className="text-sm text-gray-600">Tingkat Penyelesaian</p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Tips Pembelajaran</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    💡 Mulai dengan panduan dasar sebelum ke level lanjutan
                  </p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-800">
                    📚 Unduh dokumen panduan untuk referensi offline
                  </p>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    ⏰ Alokasikan waktu 30-45 menit untuk setiap sesi
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
