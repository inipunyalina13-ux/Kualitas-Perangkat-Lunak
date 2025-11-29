"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { UserCheck } from "lucide-react";

const plData = [
  {
    kode: "PL1",
    deskripsi: "Mampu merancang dan mengembangkan solusi perangkat lunak yang inovatif dan efisien untuk berbagai platform.",
  },
  {
    kode: "PL2",
    deskripsi: "Mampu menerapkan prinsip-prinsip kecerdasan buatan dan analisis data untuk menyelesaikan masalah kompleks.",
  },
  {
    kode: "PL3",
    deskripsi: "Memiliki kemampuan kepemimpinan dan manajerial dalam proyek teknologi informasi berskala besar.",
  },
  {
    kode: "PL4",
    deskripsi: "Mampu melakukan penelitian berkualitas yang berkontribusi pada pengembangan ilmu informatika.",
  },
];

export default function PLPage() {
  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-md bg-primary/10 text-primary">
            <UserCheck className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold">Data Profil Lulusan (PL)</h1>
      </div>

      <div className="p-6 mb-6 border rounded-lg shadow-sm bg-card">
        <form className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <Input placeholder="Kode PL" />
          <Textarea placeholder="Deskripsi Profil Lulusan" className="md:col-span-2" />
          <Button className="w-full md:w-auto self-start">Tambah PL</Button>
        </form>
      </div>

      <div className="border rounded-lg shadow-sm">
        <Table>
          <TableHeader className="bg-primary/10">
            <TableRow>
              <TableHead className="w-[100px] font-bold text-primary">Kode</TableHead>
              <TableHead className="font-bold text-primary">Deskripsi</TableHead>
              <TableHead className="w-[100px] font-bold text-primary">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {plData.map((pl) => (
              <TableRow key={pl.kode}>
                <TableCell>{pl.kode}</TableCell>
                <TableCell>{pl.deskripsi}</TableCell>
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
