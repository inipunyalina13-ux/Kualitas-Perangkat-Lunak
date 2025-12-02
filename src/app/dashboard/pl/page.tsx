"use client";

import { useState, useEffect } from "react";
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

const PL_STORAGE_KEY = 'plData';

const initialPlData = [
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

type PL = {
  kode: string;
  deskripsi: string;
};

export default function PLPage() {
  const [plData, setPlData] = useState<PL[]>([]);
  const [newPl, setNewPl] = useState<PL>({ kode: "", deskripsi: "" });

  useEffect(() => {
    const savedData = localStorage.getItem(PL_STORAGE_KEY);
    if (savedData) {
      setPlData(JSON.parse(savedData));
    } else {
      setPlData(initialPlData);
    }
  }, []);

  const updateAndSaveData = (newData: PL[]) => {
    setPlData(newData);
    localStorage.setItem(PL_STORAGE_KEY, JSON.stringify(newData));
  };


  const handleInputChange = (field: keyof PL, value: string) => {
    setNewPl((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddPl = () => {
    if (!newPl.kode || !newPl.deskripsi) {
      return; 
    }
    const newData = [newPl, ...plData];
    updateAndSaveData(newData);
    setNewPl({ kode: "", deskripsi: "" });
  };

  const handleDeletePl = (kode: string) => {
    const newData = plData.filter((pl) => pl.kode !== kode);
    updateAndSaveData(newData);
  };

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-md bg-primary/10 text-primary">
          <UserCheck className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold">Data Profil Lulusan (PL)</h1>
      </div>

      <div className="p-6 mb-6 border rounded-lg shadow-sm bg-card">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <Input
            placeholder="Kode PL"
            value={newPl.kode}
            onChange={(e) => handleInputChange("kode", e.target.value)}
          />
          <Textarea
            placeholder="Deskripsi Profil Lulusan"
            className="md:col-span-2"
            value={newPl.deskripsi}
            onChange={(e) => handleInputChange("deskripsi", e.target.value)}
          />
          <Button className="w-full md:w-auto self-start" onClick={handleAddPl}>
            Tambah PL
          </Button>
        </div>
      </div>

      <div className="border rounded-lg shadow-sm">
        <Table>
          <TableHeader className="bg-primary/10">
            <TableRow>
              <TableHead className="w-[100px] font-bold text-primary">
                Kode
              </TableHead>
              <TableHead className="font-bold text-primary">Deskripsi</TableHead>
              <TableHead className="w-[100px] font-bold text-primary">
                Aksi
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {plData.map((pl) => (
              <TableRow key={pl.kode}>
                <TableCell>{pl.kode}</TableCell>
                <TableCell>{pl.deskripsi}</TableCell>
                <TableCell>
                  <Button
                    variant="link"
                    className="p-0 h-auto text-destructive"
                    onClick={() => handleDeletePl(pl.kode)}
                  >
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
