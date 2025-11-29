"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BarChart } from "lucide-react";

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

export default function LaporanPage() {
  const [selectedMataKuliah, setSelectedMataKuliah] = useState("");

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-md bg-primary/10 text-primary">
          <BarChart className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold">Laporan Capaian Mata Kuliah & CPL</h1>
      </div>
      <p className="mb-6 text-muted-foreground">
        Pilih mata kuliah untuk melihat pemetaan CPL dan bobot penilaian yang
        terkait.
      </p>

      <div className="w-full max-w-sm">
        <Select onValueChange={setSelectedMataKuliah} value={selectedMataKuliah}>
          <SelectTrigger>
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

      {/* The content below will be shown after a course is selected */}
      {/* For now, it is a placeholder */}
      {selectedMataKuliah && (
        <div className="mt-8">
            {/* Charts and tables for the report will go here */}
        </div>
      )}
    </div>
  );
}
