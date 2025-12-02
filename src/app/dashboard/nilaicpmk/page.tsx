"use client";

import { useState, useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ClipboardList, PlusCircle } from "lucide-react";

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

type Nilai = {
  id: number;
  namaMahasiswa: string;
  mataKuliahKode: string;
  cpmk1: string;
  cpmk2: string;
  cpmk3: string;
  cpmk4: string;
  cpmk5: string;
  cpmk6: string;
  cpmk7: string;
};

const NILAI_STORAGE_KEY = 'nilaiCpmkData';

export default function NilaiCpmkPage() {
  const [selectedMataKuliah, setSelectedMataKuliah] = useState("");
  const [inputRows, setInputRows] = useState<Omit<Nilai, 'id' | 'mataKuliahKode'>[]>([
    { namaMahasiswa: "", cpmk1: "", cpmk2: "", cpmk3: "", cpmk4: "", cpmk5: "", cpmk6: "", cpmk7: "" },
  ]);
  const [savedNilai, setSavedNilai] = useState<Nilai[]>([]);

  useEffect(() => {
    const savedData = localStorage.getItem(NILAI_STORAGE_KEY);
    if (savedData) {
        setSavedNilai(JSON.parse(savedData));
    }
  }, []);

  const updateAndSaveNilai = (newNilai: Nilai[]) => {
      setSavedNilai(newNilai);
      localStorage.setItem(NILAI_STORAGE_KEY, JSON.stringify(newNilai));
  }

  const getSelectedMataKuliahName = () => {
    const mk = mataKuliahData.find(m => m.kode === selectedMataKuliah);
    return mk ? mk.nama : "";
  };
  
  const handleAddRow = () => {
    setInputRows([...inputRows, { namaMahasiswa: "", cpmk1: "", cpmk2: "", cpmk3: "", cpmk4: "", cpmk5: "", cpmk6: "", cpmk7: "" }]);
  };

  const handleInputChange = (index: number, field: keyof Omit<Nilai, 'id' | 'mataKuliahKode'>, value: string) => {
    const newRows = [...inputRows];
    newRows[index][field] = value;
    setInputRows(newRows);
  };

  const handleSaveNilai = () => {
      const newSavedNilai = [
          ...savedNilai,
          ...inputRows
            .filter(row => row.namaMahasiswa.trim() !== "")
            .map(row => ({...row, id: Date.now() + Math.random(), mataKuliahKode: selectedMataKuliah}))
      ];
      updateAndSaveNilai(newSavedNilai);
      setInputRows([{ namaMahasiswa: "", cpmk1: "", cpmk2: "", cpmk3: "", cpmk4: "", cpmk5: "", cpmk6: "", cpmk7: "" }]);
  }

  const filteredNilai = savedNilai.filter(n => n.mataKuliahKode === selectedMataKuliah);


  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-md bg-primary/10 text-primary">
          <ClipboardList className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold">Input Nilai CPMK</h1>
      </div>

      <Card className="mb-6 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <label htmlFor="mata-kuliah-select" className="text-sm font-medium">
              Pilih Mata Kuliah:
            </label>
            <Select onValueChange={setSelectedMataKuliah} value={selectedMataKuliah}>
              <SelectTrigger id="mata-kuliah-select" className="w-[400px]">
                <SelectValue placeholder="-- pilih mata kuliah --" />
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
        <div className="mt-8">
            <h2 className="text-xl font-bold mb-4">Input Nilai CPMK untuk MK: {getSelectedMataKuliahName()}</h2>
            <div className="border rounded-lg shadow-sm">
                <Table>
                    <TableHeader className="bg-gray-50">
                        <TableRow>
                            <TableHead className="w-[200px]">Nama Mahasiswa</TableHead>
                            <TableHead>CPMK1</TableHead>
                            <TableHead>CPMK2</TableHead>
                            <TableHead>CPMK3</TableHead>
                            <TableHead>CPMK4</TableHead>
                            <TableHead>CPMK5</TableHead>
                            <TableHead>CPMK6</TableHead>
                            <TableHead>CPMK7</TableHead>
                            <TableHead>Aksi</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {inputRows.map((row, index) => (
                            <TableRow key={index}>
                                <TableCell>
                                    <Input placeholder="Nama Mahasiswa" value={row.namaMahasiswa} onChange={e => handleInputChange(index, 'namaMahasiswa', e.target.value)} />
                                </TableCell>
                                {[...Array(7)].map((_, i) => (
                                    <TableCell key={i}>
                                        <Input className="w-20" placeholder="Nilai" value={row[`cpmk${i+1}` as keyof typeof row]} onChange={e => handleInputChange(index, `cpmk${i+1}` as keyof Omit<Nilai, 'id' | 'mataKuliahKode'>, e.target.value)} />
                                    </TableCell>
                                ))}
                                <TableCell>
                                    {index === inputRows.length - 1 && 
                                      <Button size="icon" variant="ghost" className="text-green-600 hover:text-green-700" onClick={handleAddRow}>
                                          <PlusCircle />
                                      </Button>
                                    }
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
            <Button className="mt-4" onClick={handleSaveNilai}>Simpan Nilai</Button>

            <div className="mt-12">
                <h2 className="text-xl font-bold mb-4">Nilai CPMK Yang Sudah Tersimpan</h2>
                <div className="border rounded-lg shadow-sm">
                    <Table>
                        <TableHeader className="bg-primary/10">
                            <TableRow>
                                <TableHead className="w-[200px] font-bold text-primary">Nama Mahasiswa</TableHead>
                                <TableHead className="font-bold text-primary">CPMK1</TableHead>
                                <TableHead className="font-bold text-primary">CPMK2</TableHead>
                                <TableHead className="font-bold text-primary">CPMK3</TableHead>
                                <TableHead className="font-bold text-primary">CPMK4</TableHead>
                                <TableHead className="font-bold text-primary">CPMK5</TableHead>
                                <TableHead className="font-bold text-primary">CPMK6</TableHead>
                                <TableHead className="font-bold text-primary">CPMK7</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredNilai.map(nilai => (
                                <TableRow key={nilai.id}>
                                    <TableCell>{nilai.namaMahasiswa}</TableCell>
                                    <TableCell>{nilai.cpmk1}</TableCell>
                                    <TableCell>{nilai.cpmk2}</TableCell>
                                    <TableCell>{nilai.cpmk3}</TableCell>
                                    <TableCell>{nilai.cpmk4}</TableCell>
                                    <TableCell>{nilai.cpmk5}</TableCell>
                                    <TableCell>{nilai.cpmk6}</TableCell>
                                    <TableCell>{nilai.cpmk7}</TableCell>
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
