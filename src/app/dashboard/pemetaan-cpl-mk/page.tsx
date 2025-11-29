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

const cplData = [
  { kode: "CPL1", nama: "Etika Profesional" },
  { kode: "CPL2", nama: "Analisis Masalah" },
  { kode: "CPL3", nama: "Penelitian dan Inovasi" },
  { kode: "CPL4", nama: "Komunikasi dan Kolaborasi" },
  { kode: "CPL5", nama: "Penguasaan Keilmuan Informatika" },
];

const mataKuliahData = [
  { kode: "INF601", nama: "Filsafat Ilmu dan Etika TI" },
  { kode: "INF602", nama: "Metodologi Penelitian Informatika" },
  { kode: "INF603", nama: "Pembelajaran Mesin" },
  { kode: "INF604", nama: "Pengolahan Data Besar" },
  { kode: "INF605", nama: "Keamanan Siber" },
  { kode: "INF606", nama: "Analisis dan Desain Sistem Informasi" },
  { kode: "INF607", nama: "Tesis" },
];

// Initial mapping data (can be managed with state later)
const initialMapping: Record<string, string[]> = {
    "CPL1": ["INF601", "INF605"],
    "CPL2": ["INF603", "INF604", "INF606"],
    "CPL3": ["INF602", "INF607"],
    "CPL4": ["INF603", "INF606", "INF607"],
    "CPL5": ["INF604", "INF605"],
};


export default function PemetaanCplMkPage() {
  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-md bg-primary/10 text-primary">
          <ArrowRightLeft className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold">Pemetaan CPL ke Mata Kuliah (MK)</h1>
      </div>
       <p className="mb-6 text-muted-foreground">
        Halaman ini digunakan untuk memetakan setiap Capaian Pembelajaran Lulusan (CPL) ke Mata Kuliah (MK) yang relevan.
      </p>

      <div className="border rounded-lg shadow-sm">
        <Table>
          <TableHeader className="bg-primary/10">
            <TableRow>
              <TableHead className="sticky left-0 z-10 font-bold bg-primary/10 text-primary">CPL</TableHead>
              {mataKuliahData.map((mk) => (
                <TableHead key={mk.kode} className="font-bold text-center text-primary">{mk.kode}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {cplData.map((cpl) => (
              <TableRow key={cpl.kode}>
                <TableCell className="sticky left-0 z-10 font-medium bg-card">
                  <div className="w-40 break-words">
                      <p className="font-bold">{cpl.kode}</p>
                      <p className="text-xs text-muted-foreground">{cpl.nama}</p>
                  </div>
                </TableCell>
                {mataKuliahData.map((mk) => (
                  <TableCell key={mk.kode} className="text-center">
                    <Checkbox
                      checked={initialMapping[cpl.kode]?.includes(mk.kode)}
                      aria-label={`Petakan ${cpl.kode} ke ${mk.kode}`}
                    />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
