"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import { Target } from "lucide-react";

const cplData = [
  {
    kode: "CPL1",
    nama: "Etika Profesional",
    kategori: "A",
    deskripsi: "Menunjukkan sikap profesional, etis, dan tanggung jawab dalam praktik informatika.",
  },
  {
    kode: "CPL2",
    nama: "Analisis Masalah",
    kategori: "K",
    deskripsi: "Mampu mengidentifikasi, menganalisis, dan memecahkan masalah kompleks di bidang informatika.",
  },
  {
    kode: "CPL3",
    nama: "Penelitian dan Inovasi",
    kategori: "SU",
    deskripsi: "Mampu melakukan penelitian ilmiah dan menghasilkan inovasi di bidang teknologi informasi.",
  },
  {
    kode: "CPL4",
    nama: "Komunikasi dan Kolaborasi",
    kategori: "K",
    deskripsi: "Mampu berkomunikasi efektif dan bekerja sama dalam tim multidisiplin.",
  },
  {
    kode: "CPL5",
    nama: "Penguasaan Keilmuan Informatika",
    kategori: "SK",
    deskripsi: "Menguasai teori, metode, dan alat analisis yang mendasari ilmu informatika.",
  },
];

export default function CPLPage() {
  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-md bg-primary/10 text-primary">
            <Target className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold">Data Capaian Pembelajaran Lulusan (CPL)</h1>
      </div>

      <div className="p-6 mb-6 border rounded-lg shadow-sm bg-card">
        <form className="grid grid-cols-1 gap-4 md:grid-cols-5">
          <Input placeholder="Kode CPL" />
          <Input placeholder="Nama CPL" />
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Sikap" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sikap">Sikap</SelectItem>
              <SelectItem value="pengetahuan">Pengetahuan</SelectItem>
              <SelectItem value="keterampilan_umum">Keterampilan Umum</SelectItem>
              <SelectItem value="keterampilan_khusus">Keterampilan Khusus</SelectItem>
            </SelectContent>
          </Select>
          <Input placeholder="Deskripsi" className="md:col-span-2" />
          <Button className="w-full md:w-auto">Tambah CPL</Button>
        </form>
      </div>

      <div className="border rounded-lg shadow-sm">
        <Table>
          <TableHeader className="bg-primary/10">
            <TableRow>
              <TableHead className="w-[100px] font-bold text-primary">Kode</TableHead>
              <TableHead className="font-bold text-primary">Nama</TableHead>
              <TableHead className="w-[100px] font-bold text-primary">Kategori</TableHead>
              <TableHead className="font-bold text-primary">Deskripsi</TableHead>
              <TableHead className="w-[100px] font-bold text-primary">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cplData.map((cpl) => (
              <TableRow key={cpl.kode}>
                <TableCell>{cpl.kode}</TableCell>
                <TableCell>{cpl.nama}</TableCell>
                <TableCell>{cpl.kategori}</TableCell>
                <TableCell>{cpl.deskripsi}</TableCell>
                <TableCell>
                  <Button variant="link" className="p-0 h-auto text-destructive">
                    Hapus
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
