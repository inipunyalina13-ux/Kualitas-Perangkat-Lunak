"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowRightLeft } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

const cplData = [
  { kode: "CPL1", nama: "Etika Profesional" },
  { kode: "CPL2", nama: "Analisis Masalah" },
  { kode: "CPL3", nama: "Penelitian dan Inovasi" },
  { kode: "CPL4", nama: "Komunikasi dan Kolaborasi" },
  { kode: "CPL5", nama: "Penguasaan Keilmuan Informatika" },
];

const mataKuliahData = [
  { kode: "INF601", nama: "Filsafat Ilmu dan Etika TI" },
  { kode: "INF603", nama: "Pembelajaran Mesin" },
];

const cpmkDataByMataKuliah: Record<string, { kode: string; deskripsi: string }[]> = {
  INF601: [
    { kode: "CPMK01", deskripsi: "Mampu menjelaskan filsafat ilmu dan etika dalam TI." },
    { kode: "CPMK02", deskripsi: "Mampu menganalisis kasus etika dalam TI." },
  ],
  INF603: [
    { kode: "CPMK01", deskripsi: "Mampu menjelaskan konsep dasar Machine Learning." },
    { kode: "CPMK02", deskripsi: "Mampu menerapkan algoritma supervised learning." },
    { kode: "CPMK03", deskripsi: "Mampu menerapkan algoritma unsupervised learning." },
  ],
};

const initialMapping: Record<string, string[]> = {
    "CPMK01-INF601": ["CPL1"],
    "CPMK02-INF601": ["CPL1"],
    "CPMK01-INF603": ["CPL2", "CPL5"],
    "CPMK02-INF603": ["CPL2", "CPL5"],
    "CPMK03-INF603": ["CPL2", "CPL4"],
};


export default function PemetaanCpmkCplPage() {
  const [selectedMataKuliah, setSelectedMataKuliah] = useState("");
  const cpmkForSelectedCourse = selectedMataKuliah ? cpmkDataByMataKuliah[selectedMataKuliah] || [] : [];

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-md bg-primary/10 text-primary">
          <ArrowRightLeft className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold">Pemetaan CPMK ke CPL</h1>
      </div>
       <p className="mb-6 text-muted-foreground">
        Halaman ini digunakan untuk memetakan setiap Capaian Pembelajaran Mata Kuliah (CPMK) ke Capaian Pembelajaran Lulusan (CPL) yang relevan.
      </p>

      <Card className="mb-6 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <label htmlFor="mata-kuliah-select" className="text-sm font-medium whitespace-nowrap">
              Pilih Mata Kuliah:
            </label>
            <Select onValueChange={setSelectedMataKuliah} value={selectedMataKuliah}>
              <SelectTrigger id="mata-kuliah-select" className="w-full md:w-[400px]">
                <SelectValue placeholder="-- Pilih Mata Kuliah --" />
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

    {selectedMataKuliah && (
      <div className="border rounded-lg shadow-sm">
        <Table>
          <TableHeader className="bg-primary/10">
            <TableRow>
              <TableHead className="sticky left-0 z-10 font-bold bg-primary/10 text-primary">CPMK</TableHead>
              {cplData.map((cpl) => (
                <TableHead key={cpl.kode} className="font-bold text-center text-primary">{cpl.kode}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {cpmkForSelectedCourse.map((cpmk) => (
              <TableRow key={cpmk.kode}>
                <TableCell className="sticky left-0 z-10 font-medium bg-card">
                  <div className="w-40 break-words">
                      <p className="font-bold">{cpmk.kode}</p>
                      <p className="text-xs text-muted-foreground">{cpmk.deskripsi}</p>
                  </div>
                </TableCell>
                {cplData.map((cpl) => (
                  <TableCell key={cpl.kode} className="text-center">
                    <Checkbox
                      checked={initialMapping[`${cpmk.kode}-${selectedMataKuliah}`]?.includes(cpl.kode)}
                      aria-label={`Petakan ${cpmk.kode} ke ${cpl.kode}`}
                    />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    )}
    </div>
  );
}
