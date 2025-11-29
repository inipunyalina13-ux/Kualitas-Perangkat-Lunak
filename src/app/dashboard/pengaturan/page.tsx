"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Settings } from "lucide-react";
import { useToast } from '@/hooks/use-toast';

export default function PengaturanPage() {
  const { toast } = useToast();
  const [prodi, setProdi] = useState("S2 Informatika");
  const [semester, setSemester] = useState("ganjil");
  const [tahunAkademik, setTahunAkademik] = useState("2023/2024");

  const handleSave = () => {
    // Here you would typically save the settings to a backend or state management
    console.log({ prodi, semester, tahunAkademik });
    toast({
      title: "Pengaturan Disimpan",
      description: "Parameter sistem telah berhasil diperbarui.",
    });
  };

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-md bg-primary/10 text-primary">
          <Settings className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold">Pengaturan Sistem</h1>
      </div>
      <p className="mb-6 text-muted-foreground">
        Halaman ini digunakan untuk mengatur parameter umum aplikasi.
      </p>

      <Card className="max-w-2xl shadow-sm">
        <CardHeader>
          <CardTitle>Parameter Aplikasi</CardTitle>
          <CardDescription>
            Ubah dan simpan parameter yang akan digunakan di seluruh aplikasi.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="prodi">Nama Program Studi</Label>
            <Input id="prodi" value={prodi} onChange={(e) => setProdi(e.target.value)} />
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="semester">Semester Aktif</Label>
              <Select value={semester} onValueChange={setSemester}>
                <SelectTrigger id="semester">
                  <SelectValue placeholder="Pilih Semester" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ganjil">Ganjil</SelectItem>
                  <SelectItem value="genap">Genap</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="tahun-akademik">Tahun Akademik</Label>
              <Input id="tahun-akademik" value={tahunAkademik} onChange={(e) => setTahunAkademik(e.target.value)} placeholder="e.g., 2023/2024" />
            </div>
          </div>
          <Button onClick={handleSave}>Simpan Pengaturan</Button>
        </CardContent>
      </Card>
    </div>
  );
}
