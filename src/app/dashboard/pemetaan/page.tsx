"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Users } from "lucide-react";

const mataKuliahData = [
  {
    kode: "INF601",
    nama: "Filsafat Ilmu dan Etika TI",
  },
  {
    kode: "INF602",
    nama: "Metodologi Penelitian Informatika",
  },
  {
    kode: "INF603",
    nama: "Pembelajaran Mesin (Machine Learning)",
  },
  {
    kode: "INF604",
    nama: "Pengolahan Data Besar (Big Data Analytics)",
  },
  {
    kode: "INF605",
    nama: "Keamanan Siber (Cyber Security)",
  },
  {
    kode: "INF606",
    nama: "Analisis dan Desain Sistem Informasi",
  },
  {
    kode: "INF607",
    nama: "Tesis",
  },
];

const cplData = [
  {
    kode: "CPL1",
    nama: "Etika Profesional",
    deskripsi: "Menunjukkan sikap profesional, etis, dan tanggung jawab dalam praktik informatika.",
  },
  {
    kode: "CPL2",
    nama: "Analisis Masalah",
    deskripsi: "Mampu mengidentifikasi, menganalisis, dan memecahkan masalah kompleks di bidang informatika.",
  },
  {
    kode: "CPL3",
    nama: "Penelitian dan Inovasi",
    deskripsi: "Mampu melakukan penelitian ilmiah dan menghasilkan inovasi di bidang teknologi informasi.",
  },
  {
    kode: "CPL4",
    nama: "Komunikasi dan Kolaborasi",
    deskripsi: "Mampu berkomunikasi efektif dan bekerja sama dalam tim multidisiplin.",
  },
  {
    kode: "CPL5",
    nama: "Penguasaan Keilmuan Informatika",
    deskripsi: "Menguasai teori, metode, dan alat analisis yang mendasari ilmu informatika.",
  },
];

export default function PemetaanPage() {
  const [selectedMataKuliah, setSelectedMataKuliah] = useState("");

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-md bg-primary/10 text-primary">
          <Users className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold">Pemetaan CPL ke Mata Kuliah</h1>
      </div>

      <Card className="mb-6 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <label htmlFor="mata-kuliah-select" className="text-sm font-medium">
              Pilih Mata Kuliah :
            </label>
            <Select onValueChange={setSelectedMataKuliah} value={selectedMataKuliah}>
              <SelectTrigger id="mata-kuliah-select" className="w-[400px]">
                <SelectValue placeholder="-- pilih --" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">-- pilih --</SelectItem>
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
      
      {selectedMataKuliah && selectedMataKuliah !== "-- pilih --" && (
        <Card className="shadow-sm">
            <CardHeader className="font-bold border-b">
                Daftar CPL
            </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-primary/10">
                <TableRow>
                  <TableHead className="w-[100px] font-bold text-primary">Kode CPL</TableHead>
                  <TableHead className="font-bold text-primary">Nama CPL</TableHead>
                  <TableHead className="font-bold text-primary">Deskripsi</TableHead>
                  <TableHead className="w-[50px] font-bold text-primary">Check</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cplData.map((cpl) => (
                  <TableRow key={cpl.kode}>
                    <TableCell>{cpl.kode}</TableCell>
                    <TableCell>{cpl.nama}</TableCell>
                    <TableCell>{cpl.deskripsi}</TableCell>
                    <TableCell className="text-center">
                      <Checkbox id={`check-${cpl.kode}`} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
          <div className="p-6 border-t">
            <Button>Simpan</Button>
          </div>
        </Card>
      )}
    </div>
  );
}
