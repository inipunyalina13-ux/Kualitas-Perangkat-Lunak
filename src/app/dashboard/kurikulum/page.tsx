"use client";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { BookOpen } from "lucide-react";

const kurikulumData = [
  {
    no: 1,
    nama: "Kurikulum Informatika 2025",
    semester: "Ganjil",
    tahun: "2025/2026",
  },
  {
    no: 2,
    nama: "Analisis Masalah",
    semester: "Ganjil",
    tahun: "2024/2025",
  },
  {
    no: 3,
    nama: "Penguasaan Keilmuan Informatika",
    semester: "Ganjil",
    tahun: "2024/2025",
  },
  {
    no: 4,
    nama: "Penelitian dan Inovasi",
    semester: "Genap",
    tahun: "2022/2024",
  },
  {
    no: 5,
    nama: "Etika Profesional",
    semester: "Ganjil",
    tahun: "2022/2024",
  },
];

export default function KurikulumPage() {
  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-md bg-primary/10 text-primary">
          <BookOpen className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold">Kurikulum</h1>
      </div>
      <p className="mb-6 text-muted-foreground">
        Halaman ini menampilkan struktur kurikulum dan mata kuliah terkait.
      </p>

      <Button className="mb-6">Tambah Kurikulum Baru</Button>

      <div className="border rounded-lg shadow-sm">
        <Table>
          <TableHeader className="bg-primary text-primary-foreground">
            <TableRow>
              <TableHead className="w-[50px] font-bold text-primary-foreground">No</TableHead>
              <TableHead className="font-bold text-primary-foreground">Nama Kurikulum</TableHead>
              <TableHead className="font-bold text-primary-foreground">Semester Aktif</TableHead>
              <TableHead className="font-bold text-primary-foreground">Tahun Akademik</TableHead>
              <TableHead className="w-[150px] font-bold text-primary-foreground">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {kurikulumData.map((item) => (
              <TableRow key={item.no}>
                <TableCell>{item.no}</TableCell>
                <TableCell>{item.nama}</TableCell>
                <TableCell>{item.semester}</TableCell>
                <TableCell>{item.tahun}</TableCell>
                <TableCell className="space-x-2">
                  <Button variant="outline" size="sm" className="bg-yellow-400 hover:bg-yellow-500 text-black">
                    Edit
                  </Button>
                  <Button variant="destructive" size="sm">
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
