"use client";

import { useState, useEffect } from "react";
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

type CPL = {
  kode: string;
  nama: string;
  kategori: string;
  deskripsi: string;
};

const CPL_STORAGE_KEY = 'cplData';

const initialCplData: CPL[] = [
  {
    kode: "CPL1",
    nama: "Etika Profesional",
    kategori: "Sikap",
    deskripsi: "Menunjukkan sikap profesional, etis, dan tanggung jawab dalam praktik informatika.",
  },
  {
    kode: "CPL2",
    nama: "Analisis Masalah",
    kategori: "Keterampilan Khusus",
    deskripsi: "Mampu mengidentifikasi, menganalisis, dan memecahkan masalah kompleks di bidang informatika.",
  },
  {
    kode: "CPL3",
    nama: "Penelitian dan Inovasi",
    kategori: "Keterampilan Umum",
    deskripsi: "Mampu melakukan penelitian ilmiah dan menghasilkan inovasi di bidang teknologi informasi.",
  },
  {
    kode: "CPL4",
    nama: "Komunikasi dan Kolaborasi",
    kategori: "Keterampilan Khusus",
    deskripsi: "Mampu berkomunikasi efektif dan bekerja sama dalam tim multidisiplin.",
  },
  {
    kode: "CPL5",
    nama: "Penguasaan Keilmuan Informatika",
    kategori: "Pengetahuan",
    deskripsi: "Menguasai teori, metode, dan alat analisis yang mendasari ilmu informatika.",
  },
];

export default function CPLPage() {
  const [cplData, setCplData] = useState<CPL[]>([]);
  const [newCpl, setNewCpl] = useState<Omit<CPL, 'kategori'> & { kategori: string }>({
    kode: "",
    nama: "",
    kategori: "Sikap",
    deskripsi: "",
  });

  useEffect(() => {
    const savedData = localStorage.getItem(CPL_STORAGE_KEY);
    if (savedData) {
      setCplData(JSON.parse(savedData));
    } else {
      setCplData(initialCplData);
    }
  }, []);

  const updateAndSaveData = (newData: CPL[]) => {
    setCplData(newData);
    localStorage.setItem(CPL_STORAGE_KEY, JSON.stringify(newData));
  };

  const handleInputChange = (field: keyof typeof newCpl, value: string) => {
    setNewCpl((prev) => ({ ...prev, [field]: value }));
  };
  
  const handleSelectChange = (value: string) => {
    setNewCpl((prev) => ({ ...prev, kategori: value }));
  }

  const handleAddCpl = () => {
    if (!newCpl.kode || !newCpl.nama || !newCpl.deskripsi) {
      return;
    }
    const newData = [newCpl, ...cplData];
    updateAndSaveData(newData);
    setNewCpl({ kode: "", nama: "", kategori: "Sikap", deskripsi: "" });
  };
  
  const handleDeleteCpl = (kode: string) => {
      const newData = cplData.filter(cpl => cpl.kode !== kode);
      updateAndSaveData(newData);
  }

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-md bg-primary/10 text-primary">
            <Target className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold">Data Capaian Pembelajaran Lulusan (CPL)</h1>
      </div>

      <div className="p-6 mb-6 border rounded-lg shadow-sm bg-card">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
          <Input 
            placeholder="Kode CPL" 
            value={newCpl.kode}
            onChange={(e) => handleInputChange('kode', e.target.value)}
          />
          <Input 
            placeholder="Nama CPL"
            value={newCpl.nama}
            onChange={(e) => handleInputChange('nama', e.target.value)}
          />
          <Select value={newCpl.kategori} onValueChange={handleSelectChange}>
            <SelectTrigger>
              <SelectValue placeholder="Sikap" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Sikap">Sikap</SelectItem>
              <SelectItem value="Pengetahuan">Pengetahuan</SelectItem>
              <SelectItem value="Keterampilan Umum">Keterampilan Umum</SelectItem>
              <SelectItem value="Keterampilan Khusus">Keterampilan Khusus</SelectItem>
            </SelectContent>
          </Select>
          <Input 
            placeholder="Deskripsi" 
            className="md:col-span-2"
            value={newCpl.deskripsi}
            onChange={(e) => handleInputChange('deskripsi', e.target.value)}
          />
          <Button className="w-full md:w-auto" onClick={handleAddCpl}>Tambah CPL</Button>
        </div>
      </div>

      <div className="border rounded-lg shadow-sm">
        <Table>
          <TableHeader className="bg-primary/10">
            <TableRow>
              <TableHead className="w-[100px] font-bold text-primary">Kode</TableHead>
              <TableHead className="font-bold text-primary">Nama</TableHead>
              <TableHead className="w-[180px] font-bold text-primary">Kategori</TableHead>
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
                  <Button variant="link" className="p-0 h-auto text-destructive" onClick={() => handleDeleteCpl(cpl.kode)}>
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
