"use client";

import * as React from "react";
import { useState, useMemo, useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FileText, Book, PlusCircle, Trash2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";


const mataKuliahData = [
  {
    kode: "INF601",
    nama: "Filsafat Ilmu dan Etika TI",
    sks: 2,
  },
  {
    kode: "INF602",
    nama: "Metodologi Penelitian Informatika",
    sks: 3,
  },
  {
    kode: "INF603",
    nama: "Pembelajaran Mesin (Machine Learning)",
    sks: 3,
  },
  {
    kode: "INF604",
    nama: "Pengolahan Data Besar (Big Data Analytics)",
    sks: 3,
  },
  {
    kode: "INF605",
    nama: "Keamanan Siber (Cyber Security)",
    sks: 3,
  },
  {
    kode: "INF606",
    nama: "Analisis dan Desain Sistem Informasi",
    sks: 3,
  },
  {
    kode: "INF607",
    nama: "Tesis",
    sks: 6,
  },
];

type RpsInputData = {
    dosen: string;
    cpl: string;
    cpmk: string;
}

type RpsDetailPertemuan = {
  id: string;
  pertemuanKe: string;
  bahanKajian: string;
  metode: string;
  waktu: string;
  cpmk: string;
}

type GeneratedRpsData = RpsInputData & {
    courseName: string;
    courseCode: string;
    sks: number;
    detailPertemuan: RpsDetailPertemuan[];
}

type RpsStorageData = {
    rpsInput: RpsInputData;
    detailPertemuan: RpsDetailPertemuan[];
    generatedRps: GeneratedRpsData | null;
}

const RPS_STORAGE_KEY_PREFIX = 'rpsData_';

export default function RPSPage() {
  const [selectedMataKuliah, setSelectedMataKuliah] = useState("");
  const [rpsInput, setRpsInput] = useState<RpsInputData>({
    dosen: "",
    cpl: "",
    cpmk: "",
  });
  const [generatedRps, setGeneratedRps] = useState<GeneratedRpsData | null>(null);

  // State for meeting details
  const [detailPertemuan, setDetailPertemuan] = useState<RpsDetailPertemuan[]>([]);
  const [newPertemuan, setNewPertemuan] = useState({
      pertemuanKe: "",
      bahanKajian: "",
      metode: "",
      waktu: "",
      cpmk: "",
  });

  const selectedCourseDetails = useMemo(() => {
    return mataKuliahData.find((mk) => mk.kode === selectedMataKuliah);
  }, [selectedMataKuliah]);

  const storageKey = useMemo(() => selectedMataKuliah ? `${RPS_STORAGE_KEY_PREFIX}${selectedMataKuliah}` : null, [selectedMataKuliah]);
  
  // Load data from localStorage when selectedMataKuliah changes
  useEffect(() => {
    if (storageKey) {
        const savedDataRaw = localStorage.getItem(storageKey);
        if (savedDataRaw) {
            const savedData: RpsStorageData = JSON.parse(savedDataRaw);
            setRpsInput(savedData.rpsInput);
            setDetailPertemuan(savedData.detailPertemuan);
            setGeneratedRps(savedData.generatedRps);
        } else {
            // Reset state if no data is found for the selected course
            setRpsInput({ dosen: "", cpl: "", cpmk: "" });
            setDetailPertemuan([]);
            setGeneratedRps(null);
        }
    } else {
        // Reset state if no course is selected
        setRpsInput({ dosen: "", cpl: "", cpmk: "" });
        setDetailPertemuan([]);
        setGeneratedRps(null);
    }
  }, [selectedMataKuliah, storageKey]);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (storageKey) {
        const dataToSave: RpsStorageData = {
            rpsInput,
            detailPertemuan,
            generatedRps,
        };
        localStorage.setItem(storageKey, JSON.stringify(dataToSave));
    }
  }, [rpsInput, detailPertemuan, generatedRps, storageKey]);


  const handleInputChange = (field: keyof RpsInputData, value: string) => {
    setRpsInput(prev => ({ ...prev, [field]: value }));
  };
  
  const handleDetailPertemuanChange = (field: keyof typeof newPertemuan, value: string) => {
    setNewPertemuan(prev => ({ ...prev, [field]: value }));
  };

  const handleAddDetailPertemuan = () => {
    if(!newPertemuan.pertemuanKe || !newPertemuan.bahanKajian || !newPertemuan.metode || !newPertemuan.waktu || !newPertemuan.cpmk) return;

    const newItem: RpsDetailPertemuan = {
      id: `pertemuan-${Date.now()}`,
      ...newPertemuan
    };
    setDetailPertemuan(prev => [...prev, newItem]);

    // Reset form
    setNewPertemuan({
      pertemuanKe: "",
      bahanKajian: "",
      metode: "",
      waktu: "",
      cpmk: "",
    });
  }

  const handleDeletePertemuan = (id: string) => {
    setDetailPertemuan(prev => prev.filter(item => item.id !== id));
  }

  const handleGenerateRps = () => {
    if (selectedCourseDetails) {
        setGeneratedRps({
            courseName: selectedCourseDetails.nama,
            courseCode: selectedCourseDetails.kode,
            sks: selectedCourseDetails.sks,
            ...rpsInput,
            detailPertemuan: detailPertemuan
        })
    }
  }


  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-md bg-primary/10 text-primary">
          <FileText className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold">Generate RPS Otomatis</h1>
      </div>

      <Card className="mb-6 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <label htmlFor="mata-kuliah-select" className="text-sm font-medium">
              Pilih Mata Kuliah:
            </label>
            <Select onValueChange={setSelectedMataKuliah} value={selectedMataKuliah}>
              <SelectTrigger id="mata-kuliah-select" className="w-full md:w-[400px]">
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

      {selectedCourseDetails && (
        <div className="space-y-8">
            <Card className="shadow-lg">
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <div className="p-2 rounded-md bg-primary/10 text-primary">
                            <Book className="w-6 h-6" />
                        </div>
                        <CardTitle>Detail Umum RPS</CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div className="p-4 border rounded-md bg-gray-50">
                            <Label>Nama Mata Kuliah</Label>
                            <p className="font-semibold">{selectedCourseDetails.nama}</p>
                        </div>
                        <div className="p-4 border rounded-md bg-gray-50">
                            <Label>Kode Mata Kuliah</Label>
                            <p className="font-semibold">{selectedCourseDetails.kode}</p>
                        </div>
                        <div className="p-4 border rounded-md bg-gray-50">
                            <Label>SKS</Label>
                            <p className="font-semibold">{selectedCourseDetails.sks}</p>
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="dosen">Dosen Pengampu</Label>
                            <Input id="dosen" placeholder="Masukkan nama dosen" value={rpsInput.dosen} onChange={e => handleInputChange('dosen', e.target.value)} />
                        </div>
                         <div className="space-y-2 md:col-span-2">
                            <Label htmlFor="cpl">CPL Prodi</Label>
                            <Textarea id="cpl" placeholder="Masukkan CPL Prodi yang dibebankan pada mata kuliah" value={rpsInput.cpl} onChange={e => handleInputChange('cpl', e.target.value)} />
                        </div>
                         <div className="space-y-2 md:col-span-2">
                            <Label htmlFor="cpmk">CPMK</Label>
                            <Textarea id="cpmk" placeholder="Masukkan CPMK" value={rpsInput.cpmk} onChange={e => handleInputChange('cpmk', e.target.value)} />
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle>Detail Rencana Pembelajaran per Pertemuan</CardTitle>
                    <CardDescription>Tambahkan detail untuk setiap pertemuan.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="mb-6 space-y-4 border p-4 rounded-lg">
                        <h4 className="font-semibold">Tambah Pertemuan Baru</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 items-end">
                            <Input placeholder="Pertemuan Ke-" value={newPertemuan.pertemuanKe} onChange={e => handleDetailPertemuanChange('pertemuanKe', e.target.value)} />
                            <Input placeholder="Bahan Kajian" value={newPertemuan.bahanKajian} onChange={e => handleDetailPertemuanChange('bahanKajian', e.target.value)} />
                            <Input placeholder="Metode Pembelajaran" value={newPertemuan.metode} onChange={e => handleDetailPertemuanChange('metode', e.target.value)} />
                            <Input placeholder="Alokasi Waktu" value={newPertemuan.waktu} onChange={e => handleDetailPertemuanChange('waktu', e.target.value)} />
                            <Input placeholder="CPMK yang Dicapai" value={newPertemuan.cpmk} onChange={e => handleDetailPertemuanChange('cpmk', e.target.value)} />
                        </div>
                        <Button onClick={handleAddDetailPertemuan} size="sm">
                            <PlusCircle className="mr-2 h-4 w-4" /> Tambah Pertemuan
                        </Button>
                    </div>

                    <div className="border rounded-lg shadow-sm">
                        <Table>
                            <TableHeader className="bg-primary/10">
                                <TableRow>
                                    <TableHead className="font-bold text-primary">Pertemuan Ke-</TableHead>
                                    <TableHead className="font-bold text-primary">Bahan Kajian</TableHead>
                                    <TableHead className="font-bold text-primary">Metode</TableHead>
                                    <TableHead className="font-bold text-primary">Waktu</TableHead>
                                    <TableHead className="font-bold text-primary">CPMK</TableHead>
                                    <TableHead className="w-[100px] font-bold text-primary text-center">Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {detailPertemuan.length > 0 ? detailPertemuan.map(item => (
                                    <TableRow key={item.id}>
                                        <TableCell>{item.pertemuanKe}</TableCell>
                                        <TableCell>{item.bahanKajian}</TableCell>
                                        <TableCell>{item.metode}</TableCell>
                                        <TableCell>{item.waktu}</TableCell>
                                        <TableCell>{item.cpmk}</TableCell>
                                        <TableCell className="text-center">
                                            <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDeletePertemuan(item.id)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                )) : (
                                    <TableRow>
                                        <TableCell colSpan={6} className="text-center text-muted-foreground">Belum ada detail pertemuan yang ditambahkan.</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            <div className="md:col-span-2">
                <Button className="w-full" onClick={handleGenerateRps} disabled={!rpsInput.dosen || !rpsInput.cpl || !rpsInput.cpmk}>
                    Generate RPS
                </Button>
            </div>
        </div>
      )}

      {generatedRps && (
        <Card className="mt-8 shadow-lg">
            <CardHeader>
                <CardTitle>Hasil Generate RPS</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="p-4 border rounded-md">
                    <p><strong>Mata Kuliah:</strong> {generatedRps.courseName} ({generatedRps.courseCode})</p>
                    <p><strong>SKS:</strong> {generatedRps.sks}</p>
                    <p><strong>Dosen Pengampu:</strong> {generatedRps.dosen}</p>
                </div>
                <div className="p-4 border rounded-md">
                    <h4 className="font-bold">CPL Prodi</h4>
                    <pre className="mt-2 whitespace-pre-wrap font-body">{generatedRps.cpl}</pre>
                </div>
                 <div className="p-4 border rounded-md">
                    <h4 className="font-bold">CPMK</h4>
                    <pre className="mt-2 whitespace-pre-wrap font-body">{generatedRps.cpmk}</pre>
                </div>
                <div>
                    <h4 className="font-bold mb-2">Rencana Pembelajaran Detail</h4>
                     <div className="border rounded-lg shadow-sm">
                        <Table>
                            <TableHeader className="bg-primary/10">
                                <TableRow>
                                    <TableHead className="font-bold text-primary">Pertemuan Ke-</TableHead>
                                    <TableHead className="font-bold text-primary">Bahan Kajian</TableHead>
                                    <TableHead className="font-bold text-primary">Metode</TableHead>
                                    <TableHead className="font-bold text-primary">Waktu</TableHead>
                                    <TableHead className="font-bold text-primary">CPMK</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {generatedRps.detailPertemuan.map(item => (
                                    <TableRow key={item.id}>
                                        <TableCell>{item.pertemuanKe}</TableCell>
                                        <TableCell>{item.bahanKajian}</TableCell>
                                        <TableCell>{item.metode}</TableCell>
                                        <TableCell>{item.waktu}</TableCell>
                                        <TableCell>{item.cpmk}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </div>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
