"use client";

import { useDesa } from "@/lib/desa-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Briefcase, Users, Home } from "lucide-react";
import { Navbar } from "@/components/navbar";

const iconMap = {
  FileText,
  Briefcase,
  Users,
  Home,
};

export default function LayananPage() {
  const { data } = useDesa();

  return (
    <div className="min-h-screen ">
      <div className="pb-17">
        <Navbar></Navbar>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Layanan Desa
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Berbagai layanan yang dapat membantu kebutuhan masyarakat desa
          </p>
        </div>

        {/* Layanan Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.layanan.map((layanan) => {
            const IconComponent =
              iconMap[layanan.icon as keyof typeof iconMap] || FileText;

            return (
              <Card
                key={layanan.id}
                className="hover:shadow-lg transition-shadow h-full"
              >
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{layanan.nama}</CardTitle>
                      <Badge variant="outline" className="mt-1">
                        Layanan Aktif
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600 leading-relaxed">
                    {layanan.deskripsi}
                  </p>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      Persyaratan:
                    </h4>
                    <ul className="space-y-2">
                      {layanan.persyaratan.map((syarat, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                          <span className="text-gray-600 text-sm">
                            {syarat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t">
                    <p className="text-sm text-gray-500">
                      💡 Datang langsung ke kantor desa untuk mengurus layanan
                      ini
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Info Tambahan */}
        <div className="mt-16 bg-green-50 rounded-lg p-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Jam Pelayanan
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Hari Kerja</h3>
                <p className="text-gray-600">
                  Senin - Jumat: 08:00 - 16:00 WIB
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Hari Sabtu</h3>
                <p className="text-gray-600">Sabtu: 08:00 - 12:00 WIB</p>
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              * Pastikan membawa semua persyaratan yang diperlukan untuk
              mempercepat proses pelayanan
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
