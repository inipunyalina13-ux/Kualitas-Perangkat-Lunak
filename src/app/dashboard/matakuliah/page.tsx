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
import { Book } from "lucide-react";

const MK_STORAGE_KEY = 'mataKuliahData';

const initialMataKuliahData = [
  {
    kode: "INF601",
    nama: "Filsafat Ilmu dan Etika TI",
    sks: 2,
    semester: 1,
    track: "CORE",
  },
  {
    kode: "INF602",
    nama: "Metodologi Penelitian Informatika",
    sks: 3,
    semester: 1,
    track: "CORE",
  },
  {
    kode: "INF603",
    nama: "Pembelajaran Mesin (Machine Learning)",
    sks: 3,
    semester: 2,
    track: "TI",
  },
  {
    kode: "INF604",
    nama: "Pengolahan Data Besar (Big Data Analytics)",
    sks: 3,
    semester: 2,
    track: "TI",
  },
  {
    kode: "INF605",
    nama: "Keamanan Siber (Cyber Security)",
    sks: 3,
    semester: 3,
    track: "TI",
  },
  {
    kode: "INF606",
    nama: "Analisis dan Desain Sistem Informasi",
    sks: 3,
    semester: 3,
    track: "SC",
  },
  {
    kode: "INF607",
    nama: "Tesis",
    sks: 6,
    semester: 4,
    track: "CORE",
  },
];

type MataKuliah = {
  kode: string;
  nama: string;
  sks: number;
  semester: number;
  track: string;
};

export default function MataKuliahPage() {
  const [mataKuliahList, setMataKuliahList] = useState<MataKuliah[]>([]);
  const [newMataKuliah, setNewMataKuliah] = useState({
    kode: "",
    nama: "",
    sks: "",
    semester: "",
    track: "",
  });

  useEffect(() => {
    const savedData = localStorage.getItem(MK_STORAGE_KEY);
    if (savedData) {
      setMataKuliahList(JSON.parse(savedData));
    } else {
      setMataKuliahList(initialMataKuliahData);
    }
  }, []);

  const updateAndSaveData = (newData: MataKuliah[]) => {
    setMataKuliahList(newData);
    localStorage.setItem(MK_STORAGE_KEY, JSON.stringify(newData));
  };

  const handleInputChange = (field: keyof typeof newMataKuliah, value: string) => {
    setNewMataKuliah((prev) => ({ ...prev, [field]: value }));
  };

  const handleSelectChange = (value: string) => {
    setNewMataKuliah((prev) => ({ ...prev, track: value }));
  };

  const handleAddMataKuliah = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!newMataKuliah.kode || !newMataKuliah.nama || !newMataKuliah.sks || !newMataKuliah.semester || !newMataKuliah.track) {
      return;
    }
    const newEntry: MataKuliah = {
      kode: newMataKuliah.kode,
      nama: newMataKuliah.nama,
      sks: parseInt(newMataKuliah.sks, 10),
      semester: parseInt(newMataKuliah.semester, 10),
      track: newMataKuliah.track,
    };
    const newData = [newEntry, ...mataKuliahList];
    updateAndSaveData(newData);
    setNewMataKuliah({ kode: "", nama: "", sks: "", semester: "", track: "" });
  };

  const handleDelete = (kode: string) => {
    const newData = mataKuliahList.filter((mk) => mk.kode !== kode);
    updateAndSaveData(newData);
  };


  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-md bg-primary/10 text-primary">
            <Book className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold">Data Mata Kuliah</h1>
      </div>

      <div className="p-6 mb-6 border rounded-lg shadow-sm bg-card">
        <form className="grid grid-cols-1 gap-4 md:grid-cols-6">
          <Input 
            placeholder="Kode MK" 
            value={newMataKuliah.kode}
            onChange={(e) => handleInputChange("kode", e.target.value)}
          />
          <Input 
            placeholder="Nama Mata Kuliah" 
            className="md:col-span-2"
            value={newMataKuliah.nama}
            onChange={(e) => handleInputChange("nama", e.target.value)}
          />
          <Input 
            placeholder="SKS" 
            type="number" 
            value={newMataKuliah.sks}
            onChange={(e) => handleInputChange("sks", e.target.value)}
          />
          <Input 
            placeholder="Semester" 
            type="number" 
            value={newMataKuliah.semester}
            onChange={(e) => handleInputChange("semester", e.target.value)}
          />
          <Select value={newMataKuliah.track} onValueChange={handleSelectChange}>
            <SelectTrigger>
              <SelectValue placeholder="Track" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="CORE">CORE</SelectItem>
              <SelectItem value="TI">TI</SelectItem>
              <SelectItem value="SC">SC</SelectItem>
            </SelectContent>
          </Select>
          <Button className="w-full md:w-auto md:col-start-6" onClick={handleAddMataKuliah}>Tambah MK</Button>
        </form>
      </div>

      <div className="border rounded-lg shadow-sm">
        <Table>
          <TableHeader className="bg-primary/10">
            <TableRow>
              <TableHead className="font-bold text-primary">Kode</TableHead>
              <TableHead className="font-bold text-primary">Nama Mata Kuliah</TableHead>
              <TableHead className="font-bold text-primary">SKS</TableHead>
              <TableHead className="font-bold text-primary">Semester</TableHead>
              <TableHead className="font-bold text-primary">Track</TableHead>
              <TableHead className="font-bold text-primary">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mataKuliahList.map((mk) => (
              <TableRow key={mk.kode}>
                <TableCell>{mk.kode}</TableCell>
                <TableCell>{mk.nama}</TableCell>
                <TableCell>{mk.sks}</TableCell>
                <TableCell>{mk.semester}</TableCell>
                <TableCell>{mk.track}</TableCell>
                <TableCell>
                  <Button variant="link" className="p-0 h-auto text-destructive" onClick={() => handleDelete(mk.kode)}>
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
