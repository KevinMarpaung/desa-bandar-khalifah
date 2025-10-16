"use client";

import { useDesa } from "@/lib/desa-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Globe, Clock } from "lucide-react";
import { Navbar } from "@/components/navbar";

export default function KontakPage() {
  const { data } = useDesa();

  return (
    <div className="min-h-screen ">
      <div className="pb-17">
        <Navbar></Navbar>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Kontak Kami</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hubungi kami untuk informasi lebih lanjut atau bantuan yang Anda
            butuhkan
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Informasi Kontak */}
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-green-600">
                  Informasi Kontak
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Alamat</h3>
                    <p className="text-gray-600">{data.kontak.alamat}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Telepon
                    </h3>
                    <p className="text-gray-600">{data.kontak.telepon}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                    <p className="text-gray-600">{data.kontak.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Globe className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Website
                    </h3>
                    <p className="text-gray-600">{data.kontak.website}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Jam Operasional */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-blue-600 flex items-center gap-2">
                  <Clock className="w-6 h-6" />
                  Jam Operasional
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-medium">Senin - Jumat</span>
                  <span className="text-gray-600">08:00 - 16:00 WIB</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-medium">Sabtu</span>
                  <span className="text-gray-600">08:00 - 12:00 WIB</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="font-medium">Minggu</span>
                  <span className="text-red-600">Tutup</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Form Kontak */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-purple-600">
                Kirim Pesan
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nama">Nama Lengkap</Label>
                    <Input id="nama" placeholder="Masukkan nama lengkap" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="nama@email.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="telepon">Nomor Telepon</Label>
                  <Input id="telepon" placeholder="08xxxxxxxxxx" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subjek">Subjek</Label>
                  <Input id="subjek" placeholder="Subjek pesan" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pesan">Pesan</Label>
                  <Textarea
                    id="pesan"
                    placeholder="Tulis pesan Anda di sini..."
                    rows={6}
                  />
                </div>

                <Button type="submit" className="w-full">
                  Kirim Pesan
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Map Placeholder */}
        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-gray-900">
                Lokasi Desa
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d23461.644672504117!2d97.90959637956477!3d4.1493706816391285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x303765a6e5b36065%3A0xea0d0f4ae020f0b5!2sBandar%20Khalifah%2C%20Kec.%20Tamiang%20Hulu%2C%20Kabupaten%20Aceh%20Tamiang%2C%20Aceh!5e1!3m2!1sid!2sid!4v1752104304473!5m2!1sid!2sid"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                ></iframe>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
