"use client";

import { useState, useMemo } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BarChart, BookCopy, FilePieChart } from "lucide-react";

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

const laporanData: Record<string, {
    cpl: { kode: string; nama: string; level: string }[];
    penilaian: { instrumen: string; bobot: number }[];
}> = {
    "INF601": {
        cpl: [
            { kode: "CPL1", nama: "Etika Profesional", level: "H" },
        ],
        penilaian: [
            { instrumen: "Tugas Esai", bobot: 50 },
            { instrumen: "UAS", bobot: 50 },
        ]
    },
    "INF602": {
        cpl: [
            { kode: "CPL3", nama: "Penelitian dan Inovasi", level: "H" },
        ],
        penilaian: [
            { instrumen: "Proposal Penelitian", bobot: 60 },
            { instrumen: "Presentasi", bobot: 40 },
        ]
    },
    "INF603": {
        cpl: [
            { kode: "CPL2", nama: "Analisis Masalah", level: "H" },
            { kode: "CPL4", nama: "Komunikasi dan Kolaborasi", level: "M" },
        ],
        penilaian: [
            { instrumen: "Tugas / Project", bobot: 30 },
            { instrumen: "UTS", bobot: 30 },
            { instrumen: "UAS", bobot: 40 },
        ]
    },
    "INF604": {
        cpl: [
            { kode: "CPL2", nama: "Analisis Masalah", level: "H" },
            { kode: "CPL5", nama: "Penguasaan Keilmuan Informatika", level: "M" },
        ],
        penilaian: [
            { instrumen: "Project", bobot: 40 },
            { instrumen: "UTS", bobot: 30 },
            { instrumen: "UAS", bobot: 30 },
        ]
    },
    "INF605": {
        cpl: [
            { kode: "CPL1", nama: "Etika Profesional", level: "M" },
            { kode: "CPL5", nama: "Penguasaan Keilmuan Informatika", level: "H" },
        ],
        penilaian: [
            { instrumen: "Tugas Praktikum", bobot: 40 },
            { instrumen: "UTS", bobot: 30 },
            { instrumen: "UAS", bobot: 30 },
        ]
    },
    "INF606": {
        cpl: [
            { kode: "CPL2", nama: "Analisis Masalah", level: "M" },
            { kode: "CPL4", nama: "Komunikasi dan Kolaborasi", level: "H" },
        ],
        penilaian: [
            { instrumen: "Studi Kasus", bobot: 40 },
            { instrumenUTS: "Ujian Tengah Semester", bobot: 30 },
            { instrumen: "UAS", bobot: 30 },
        ]
    },
     "INF607": {
        cpl: [
            { kode: "CPL3", nama: "Penelitian dan Inovasi", level: "H" },
            { kode: "CPL4", nama: "Komunikasi dan Kolaborasi", level: "H" },
        ],
        penilaian: [
            { instrumen: "Seminar Proposal", bobot: 30 },
            { instrumen: "Seminar Hasil", bobot: 30 },
            { instrumen: "Sidang Tesis", bobot: 40 },
        ]
    }
};

export default function LaporanPage() {
  const [selectedMataKuliah, setSelectedMataKuliah] = useState("");

  const selectedReportData = useMemo(() => {
    return selectedMataKuliah ? laporanData[selectedMataKuliah] : null;
  }, [selectedMataKuliah]);

  const getSelectedMataKuliahName = () => {
    const mk = mataKuliahData.find(m => m.kode === selectedMataKuliah);
    return mk ? mk.nama : "";
  };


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

      <div className="w-full max-w-sm mb-8">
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

      {selectedMataKuliah && selectedReportData && (
        <div className="space-y-8">
          <h2 className="text-xl font-bold">{getSelectedMataKuliahName()}</h2>
          
          {/* Pemetaan CPL */}
          <div>
            <div className="flex items-center gap-2 mb-4">
                <div className="p-1 rounded-md bg-primary/10 text-primary">
                    <BookCopy className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg">Pemetaan CPL</h3>
            </div>
            <div className="border rounded-lg shadow-sm">
                <Table>
                    <TableHeader className="bg-primary text-primary-foreground">
                        <TableRow>
                            <TableHead className="w-[150px] font-bold text-primary-foreground">Kode CPL</TableHead>
                            <TableHead className="font-bold text-primary-foreground">Nama CPL</TableHead>
                            <TableHead className="w-[100px] font-bold text-primary-foreground">Level</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {selectedReportData.cpl.map((cpl) => (
                            <TableRow key={cpl.kode}>
                                <TableCell>{cpl.kode}</TableCell>
                                <TableCell>{cpl.nama}</TableCell>
                                <TableCell>{cpl.level}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
          </div>

          {/* Komponen Penilaian */}
          <div>
            <div className="flex items-center gap-2 mb-4">
                <div className="p-1 rounded-md bg-primary/10 text-primary">
                    <FilePieChart className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg">Komponen Penilaian</h3>
            </div>
            <div className="border rounded-lg shadow-sm">
                <Table>
                    <TableHeader className="bg-primary text-primary-foreground">
                        <TableRow>
                            <TableHead className="font-bold text-primary-foreground">Instrumen</TableHead>
                            <TableHead className="w-[150px] font-bold text-primary-foreground">Bobot (%)</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {selectedReportData.penilaian.map((penilaian, index) => (
                            <TableRow key={index}>
                                <TableCell>{penilaian.instrumen}</TableCell>
                                <TableCell>{penilaian.bobot.toFixed(2)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
