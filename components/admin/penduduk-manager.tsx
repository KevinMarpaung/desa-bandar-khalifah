"use client"

import type React from "react"

import useSWR from "swr"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"

type Penduduk = {
  id: string
  nama: string
  jenisKelamin: "Laki-laki" | "Perempuan"
  umur: number
}

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function PendudukManager() {
  const { data, isLoading, mutate } = useSWR<Penduduk[]>("/api/penduduk", fetcher)
  const [nama, setNama] = useState("")
  const [jenisKelamin, setJenisKelamin] = useState<"Laki-laki" | "Perempuan" | "">("")
  const [umur, setUmur] = useState<number | "">("")

  async function addPenduduk(e: React.FormEvent) {
    e.preventDefault()
    if (!nama || !jenisKelamin || umur === "") return
    const res = await fetch("/api/penduduk", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nama, jenisKelamin, umur: Number(umur) }),
    })
    if (res.ok) {
      setNama("")
      setJenisKelamin("")
      setUmur("")
      mutate()
    }
  }

  async function updateField(id: string, field: keyof Omit<Penduduk, "id">, value: string | number) {
    const res = await fetch(`/api/penduduk/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: value }),
    })
    if (res.ok) mutate()
  }

  async function remove(id: string) {
    const res = await fetch(`/api/penduduk/${id}`, { method: "DELETE" })
    if (res.ok) mutate()
  }

  return (
    <div className="grid gap-6">
      <form onSubmit={addPenduduk} className="grid gap-4 sm:grid-cols-3">
        <div className="grid gap-2">
          <Label htmlFor="p-nama">Nama</Label>
          <Input id="p-nama" value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama lengkap" />
        </div>
        <div className="grid gap-2">
          <Label>Jenis Kelamin</Label>
          <Select value={jenisKelamin} onValueChange={(v) => setJenisKelamin(v as any)}>
            <SelectTrigger>
              <SelectValue placeholder="Pilih jenis kelamin" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Laki-laki">Laki-laki</SelectItem>
              <SelectItem value="Perempuan">Perempuan</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="p-umur">Umur</Label>
          <Input
            id="p-umur"
            type="number"
            min={0}
            value={umur}
            onChange={(e) => setUmur(e.target.value === "" ? "" : Number(e.target.value))}
            placeholder="Umur"
          />
        </div>
        <div className="sm:col-span-3">
          <Button type="submit">Tambah</Button>
        </div>
      </form>

      <div className="grid gap-3">
        {isLoading && <p className="text-muted-foreground text-sm">Memuat data…</p>}
        {!isLoading && (!data || data.length === 0) && (
          <p className="text-muted-foreground text-sm">Belum ada data penduduk.</p>
        )}
        {data?.map((p) => (
          <Card key={p.id}>
            <CardContent className="pt-6 grid gap-3 sm:grid-cols-4">
              <Input value={p.nama} onChange={(e) => updateField(p.id, "nama", e.target.value)} />
              <Select value={p.jenisKelamin} onValueChange={(v) => updateField(p.id, "jenisKelamin", v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Laki-laki">Laki-laki</SelectItem>
                  <SelectItem value="Perempuan">Perempuan</SelectItem>
                </SelectContent>
              </Select>
              <Input
                type="number"
                min={0}
                value={p.umur}
                onChange={(e) => updateField(p.id, "umur", Number(e.target.value) || 0)}
              />
              <div className="flex gap-2">
                <Button variant="destructive" onClick={() => remove(p.id)}>
                  Hapus
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
