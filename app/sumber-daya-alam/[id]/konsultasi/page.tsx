"use client";

import type React from "react";
import { useDesa } from "@/lib/desa-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  MessageCircle,
  Clock,
  Star,
  Send,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { useState } from "react";

const experts = [
  {
    id: "1",
    name: "Dr. Budi Santoso",
    specialty: "Ahli Kehutanan",
    rating: 4.9,
    experience: "15+ tahun",
    avatar: "/placeholder.svg?height=80&width=80",
    status: "online",
    responseTime: "< 2 jam",
  },
  {
    id: "2",
    name: "Ir. Sari Dewi",
    specialty: "Ahli Pertanian Berkelanjutan",
    rating: 4.8,
    experience: "12+ tahun",
    avatar: "/placeholder.svg?height=80&width=80",
    status: "online",
    responseTime: "< 1 jam",
  },
  {
    id: "3",
    name: "Prof. Ahmad Hidayat",
    specialty: "Ahli Sumber Daya Air",
    rating: 5.0,
    experience: "20+ tahun",
    avatar: "/placeholder.svg?height=80&width=80",
    status: "offline",
    responseTime: "< 4 jam",
  },
];

export default function KonsultasiPage({ params }: any) {
  const { id } = params as { id: string };
  const { data } = useDesa();
  const sumberDaya = data.sumberDayaAlam.find((item) => item.id === params.id);
  const [selectedExpert, setSelectedExpert] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  if (!sumberDaya) {
    notFound();
  }

  const handleSubmitConsultation = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle consultation submission
    alert("Konsultasi berhasil dikirim! Ahli akan menghubungi Anda segera.");
    setMessage("");
    setName("");
    setEmail("");
    setSelectedExpert(null);
  };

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
              Konsultasi {sumberDaya.nama}
            </h1>
            <p className="text-gray-600">
              Dapatkan saran ahli untuk pengelolaan optimal
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Expert Selection */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-blue-600" />
                  Pilih Ahli Konsultan
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {experts.map((expert) => (
                  <div
                    key={expert.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      selectedExpert === expert.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => setSelectedExpert(expert.id)}
                  >
                    <div className="flex items-center gap-4">
                      <Avatar className="w-16 h-16">
                        <AvatarImage
                          src={expert.avatar || "/placeholder.svg"}
                          alt={expert.name}
                        />
                        <AvatarFallback>
                          {expert.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-gray-900">
                            {expert.name}
                          </h3>
                          <Badge
                            variant={
                              expert.status === "online"
                                ? "default"
                                : "secondary"
                            }
                            className={
                              expert.status === "online"
                                ? "bg-green-100 text-green-800"
                                : ""
                            }
                          >
                            {expert.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          {expert.specialty}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span>{expert.rating}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{expert.responseTime}</span>
                          </div>
                          <span>{expert.experience}</span>
                        </div>
                      </div>

                      {selectedExpert === expert.id && (
                        <CheckCircle className="w-6 h-6 text-blue-600" />
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Consultation Form */}
            {selectedExpert && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Form Konsultasi</CardTitle>
                </CardHeader>
                <CardContent>
                  <form
                    onSubmit={handleSubmitConsultation}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Nama Lengkap</Label>
                        <Input
                          id="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Masukkan nama lengkap"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Masukkan email"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="message">Pertanyaan/Masalah</Label>
                      <Textarea
                        id="message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Jelaskan masalah atau pertanyaan Anda tentang pengelolaan sumber daya ini..."
                        rows={6}
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full">
                      <Send className="w-4 h-4 mr-2" />
                      Kirim Konsultasi
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Resource Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Informasi Sumber Daya</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <span>{sumberDaya.lokasi}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Badge variant="outline">{sumberDaya.kategori}</Badge>
                  <Badge variant="outline">Potensi {sumberDaya.potensi}</Badge>
                </div>
                <p className="text-sm text-gray-600">{sumberDaya.deskripsi}</p>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Kontak Darurat</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-green-600" />
                  <div>
                    <p className="text-sm font-medium">Hotline Desa</p>
                    <p className="text-sm text-gray-600">+62 812-3456-7890</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-blue-600" />
                  <div>
                    <p className="text-sm font-medium">Email Desa</p>
                    <p className="text-sm text-gray-600">
                      info@desasukamaju.id
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* FAQ */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">FAQ Konsultasi</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm font-medium mb-1">
                    Berapa lama waktu respons?
                  </p>
                  <p className="text-xs text-gray-600">
                    Biasanya dalam 1-4 jam tergantung ahli yang dipilih.
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium mb-1">
                    Apakah konsultasi gratis?
                  </p>
                  <p className="text-xs text-gray-600">
                    Ya, konsultasi dasar gratis untuk warga desa.
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium mb-1">
                    Bagaimana follow-up?
                  </p>
                  <p className="text-xs text-gray-600">
                    Ahli akan menghubungi via email atau telepon.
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
