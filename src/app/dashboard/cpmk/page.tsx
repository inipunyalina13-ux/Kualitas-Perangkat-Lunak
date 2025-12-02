"use client";

import { useState, useMemo, useEffect } from "react";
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Book } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

const mataKuliahData = [
  { kode: "INF601", nama: "Filsafat Ilmu dan Etika TI" },
  { kode: "INF602", nama: "Metodologi Penelitian Informatika" },
  { kode: "INF603", nama: "Pembelajaran Mesin (Machine Learning)" },
  { kode: "INF604", nama: "Pengolahan Data Besar (Big Data Analytics)" },
  { kode: "INF605", nama: "Keamanan Siber (Cyber Security)" },
  { kode: "INF606", nama: "Analisis dan Desain Sistem Informasi" },
  { kode: "INF607", nama: "Tesis" },
];

type CPMK = {
  id: string;
  kode: string;
  deskripsi: string;
};

const CPMK_STORAGE_KEY = 'cpmkData';

const initialCpmkDataStore: Record<string, CPMK[]> = {
  INF601: [
    { id: "1-1", kode: "CPMK01", deskripsi: "Mampu menjelaskan filsafat ilmu dan etika dalam TI." },
    { id: "1-2", kode: "CPMK02", deskripsi: "Mampu menganalisis kasus etika dalam TI." },
  ],
  INF603: [
    { id: "3-1", kode: "CPMK01", deskripsi: "Mampu menjelaskan konsep dasar Machine Learning." },
    { id: "3-2", kode: "CPMK02", deskripsi: "Mampu menerapkan algoritma supervised learning." },
    { id: "3-3", kode: "CPMK03", deskripsi: "Mampu menerapkan algoritma unsupervised learning." },
  ],
};


export default function CpmkPage() {
  const [selectedMataKuliah, setSelectedMataKuliah] = useState("");
  const [cpmkList, setCpmkList] = useState<Record<string, CPMK[]>>({});
  const [newCpmkKode, setNewCpmkKode] = useState("");
  const [newCpmkDeskripsi, setNewCpmkDeskripsi] = useState("");

  useEffect(() => {
    const savedData = localStorage.getItem(CPMK_STORAGE_KEY);
    if (savedData) {
      setCpmkList(JSON.parse(savedData));
    } else {
      setCpmkList(initialCpmkDataStore);
    }
  }, []);

  const updateAndSaveData = (newData: Record<string, CPMK[]>) => {
    setCpmkList(newData);
    localStorage.setItem(CPMK_STORAGE_KEY, JSON.stringify(newData));
  };

  const currentCpmks = useMemo(() => {
    return selectedMataKuliah ? cpmkList[selectedMataKuliah] || [] : [];
  }, [selectedMataKuliah, cpmkList]);

  const handleAddCpmk = () => {
    if (!selectedMataKuliah || !newCpmkKode || !newCpmkDeskripsi) return;

    const newCpmk: CPMK = {
      id: `${selectedMataKuliah}-${Date.now()}`,
      kode: newCpmkKode,
      deskripsi: newCpmkDeskripsi,
    };

    const updatedCpmks = {
      ...cpmkList,
      [selectedMataKuliah]: [...(cpmkList[selectedMataKuliah] || []), newCpmk],
    };

    updateAndSaveData(updatedCpmks);
    setNewCpmkKode("");
    setNewCpmkDeskripsi("");
  };

  const handleDeleteCpmk = (cpmkId: string) => {
    if (!selectedMataKuliah) return;

    const updatedCpmkForCourse = (cpmkList[selectedMataKuliah] || []).filter(c => c.id !== cpmkId);
    
    const updatedCpmks = {
      ...cpmkList,
      [selectedMataKuliah]: updatedCpmkForCourse,
    };
    
    updateAndSaveData(updatedCpmks);
  };


  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-md bg-primary/10 text-primary">
          <GraduationCap className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold">Data CPMK per Mata Kuliah</h1>
      </div>

      <Card className="mb-6 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <label htmlFor="mata-kuliah-select" className="text-sm font-medium whitespace-nowrap">
              Pilih Mata Kuliah:
            </label>
            <Select onValueChange={setSelectedMataKuliah} value={selectedMataKuliah}>
              <SelectTrigger id="mata-kuliah-select" className="w-full md:w-[400px]">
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
        </CardContent>
      </Card>

      {selectedMataKuliah && (
        <div className="space-y-8">
            {/* Form to add new CPMK */}
            <Card>
                <CardHeader>
                    <CardTitle>Tambah CPMK Baru</CardTitle>
                </CardHeader>
                <CardContent>
                     <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                        <Input 
                            placeholder="Kode CPMK (e.g., CPMK01)" 
                            value={newCpmkKode}
                            onChange={(e) => setNewCpmkKode(e.target.value)}
                        />
                        <Textarea 
                            placeholder="Deskripsi CPMK" 
                            className="md:col-span-2" 
                            value={newCpmkDeskripsi}
                            onChange={(e) => setNewCpmkDeskripsi(e.target.value)}
                        />
                        <Button onClick={handleAddCpmk} className="self-start">Tambah CPMK</Button>
                    </div>
                </CardContent>
            </Card>


          {/* Table of existing CPMKs */}
          <div>
            <div className="flex items-center gap-2 mb-4">
                <div className="p-1 rounded-md bg-primary/10 text-primary">
                    <Book className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold">Daftar CPMK untuk {selectedMataKuliah}</h3>
            </div>
            <div className="border rounded-lg shadow-sm">
                <Table>
                    <TableHeader className="bg-primary/10">
                        <TableRow>
                            <TableHead className="w-[150px] font-bold text-primary">Kode CPMK</TableHead>
                            <TableHead className="font-bold text-primary">Deskripsi</TableHead>
                            <TableHead className="w-[100px] text-right font-bold text-primary">Aksi</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {currentCpmks.length > 0 ? (
                            currentCpmks.map((cpmk) => (
                                <TableRow key={cpmk.id}>
                                    <TableCell>{cpmk.kode}</TableCell>
                                    <TableCell>{cpmk.deskripsi}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="link" className="p-0 h-auto text-destructive" onClick={() => handleDeleteCpmk(cpmk.id)}>
                                            Hapus
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={3} className="text-center text-muted-foreground">
                                    Belum ada CPMK untuk mata kuliah ini.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
