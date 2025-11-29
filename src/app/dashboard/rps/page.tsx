"use client";

import { useState, useMemo } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FileText, Book } from "lucide-react";

const mataKuliahData = [
  {
    kode: "INF601",
    nama: "Filsafat Ilmu dan Etika TI",
    sks: 2,
  },
  {
    kode: "INF602",
    nama: "Metodologi Penelitian Informatika",
    sks: 3,
  },
  {
    kode: "INF603",
    nama: "Pembelajaran Mesin (Machine Learning)",
    sks: 3,
  },
  {
    kode: "INF604",
    nama: "Pengolahan Data Besar (Big Data Analytics)",
    sks: 3,
  },
  {
    kode: "INF605",
    nama: "Keamanan Siber (Cyber Security)",
    sks: 3,
  },
  {
    kode: "INF606",
    nama: "Analisis dan Desain Sistem Informasi",
    sks: 3,
  },
  {
    kode: "INF607",
    nama: "Tesis",
    sks: 6,
  },
];

export default function RPSPage() {
  const [selectedMataKuliah, setSelectedMataKuliah] = useState("");

  const selectedCourseDetails = useMemo(() => {
    return mataKuliahData.find((mk) => mk.kode === selectedMataKuliah);
  }, [selectedMataKuliah]);

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-md bg-primary/10 text-primary">
          <FileText className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold">Generate RPS Otomatis</h1>
      </div>

      <Card className="mb-6 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <label htmlFor="mata-kuliah-select" className="text-sm font-medium">
              Pilih Mata Kuliah:
            </label>
            <Select onValueChange={setSelectedMataKuliah} value={selectedMataKuliah}>
              <SelectTrigger id="mata-kuliah-select" className="w-[400px]">
                <SelectValue placeholder="-- pilih mata kuliah --" />
              </SelectTrigger>
              <SelectContent>
                {mataKuliahData.map((mk) => (
                  <SelectItem key={mk.kode} value={mk.kode}>
                    {mk.kode} - {mk.nama}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {selectedCourseDetails && (
        <Card className="mt-8 shadow-lg">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <div className="p-2 rounded-md bg-primary/10 text-primary">
                        <Book className="w-6 h-6" />
                    </div>
                    <CardTitle>Detail RPS</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <form className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="p-4 border rounded-md bg-gray-50">
                        <Label>Nama Mata Kuliah</Label>
                        <p className="font-semibold">{selectedCourseDetails.nama}</p>
                    </div>
                    <div className="p-4 border rounded-md bg-gray-50">
                        <Label>Kode Mata Kuliah</Label>
                        <p className="font-semibold">{selectedCourseDetails.kode}</p>
                    </div>
                    <div className="p-4 border rounded-md bg-gray-50">
                        <Label>SKS</Label>
                        <p className="font-semibold">{selectedCourseDetails.sks}</p>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="dosen">Dosen Pengampu</Label>
                        <Input id="dosen" placeholder="Masukkan nama dosen" />
                    </div>
                     <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="cpl">CPL Prodi</Label>
                        <Textarea id="cpl" placeholder="Masukkan CPL Prodi yang dibebankan pada mata kuliah" />
                    </div>
                     <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="cpmk">CPMK</Label>
                        <Textarea id="cpmk" placeholder="Masukkan CPMK" />
                    </div>
                    <div className="md:col-span-2">
                        <Button className="w-full">Generate RPS</Button>
                    </div>
                </form>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
