"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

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

const cpmkData = [
    { id: "CPMK1", label: "CPMK1" },
    { id: "CPMK2", label: "CPMK2" },
    { id: "CPMK3", label: "CPMK3" },
    { id: "CPMK4", label: "CPMK4" },
    { id: "CPMK5", label: "CPMK5" },
    { id: "CPMK6", label: "CPMK6" },
    { id: "CPMK7", label: "CPMK7" },
];

interface Pertemuan {
  id: number;
  pertemuanKe: string;
  topik: string;
  deskripsi: string;
  cpmk: string[];
}

let pertemuanListState: Pertemuan[] = [];

export default function PemetaanPage() {
  const [selectedMataKuliah, setSelectedMataKuliah] = useState("");
  const [pertemuanKe, setPertemuanKe] = useState("");
  const [topik, setTopik] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [selectedCpmk, setSelectedCpmk] = useState<Record<string, boolean>>({});
  const [pertemuanList, setPertemuanList] = useState<Pertemuan[]>(pertemuanListState);

  const handleCpmkChange = (cpmkId: string) => {
    setSelectedCpmk(prev => ({ ...prev, [cpmkId]: !prev[cpmkId] }));
  };

  const updatePertemuanList = (newList: Pertemuan[]) => {
    pertemuanListState = newList;
    setPertemuanList(newList);
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cpmk = Object.keys(selectedCpmk).filter(key => selectedCpmk[key]);
    if (pertemuanKe && topik && deskripsi && cpmk.length > 0) {
      const newPertemuan: Pertemuan = {
        id: Date.now(),
        pertemuanKe,
        topik,
        deskripsi,
        cpmk,
      };
      updatePertemuanList([...pertemuanList, newPertemuan]);

      // Reset form
      setPertemuanKe("");
      setTopik("");
      setDeskripsi("");
      setSelectedCpmk({});
    }
  };

  const handleDelete = (id: number) => {
    updatePertemuanList(pertemuanList.filter(p => p.id !== id));
  };


  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-md bg-primary/10 text-primary">
          <Users className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold">Pemetaan CPL & Pertemuan</h1>
      </div>

      <Card className="mb-6 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <label htmlFor="mata-kuliah-select" className="text-sm font-medium">
              Pilih Mata Kuliah :
            </label>
            <Select onValueChange={setSelectedMataKuliah} value={selectedMataKuliah}>
              <SelectTrigger id="mata-kuliah-select" className="w-[400px]">
                <SelectValue placeholder="-- pilih --" />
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
        <>
          <Card className="w-full max-w-2xl mx-auto mt-8 shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-2">
                  <div className="p-2 rounded-md bg-primary/10 text-primary">
                      <Briefcase className="w-6 h-6" />
                  </div>
                  <CardTitle>Tambah Pertemuan</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="pertemuan-ke">Pertemuan Ke:</Label>
                        <Input id="pertemuan-ke" placeholder="e.g., 1" value={pertemuanKe} onChange={(e) => setPertemuanKe(e.target.value)} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="topik">Topik:</Label>
                        <Input id="topik" placeholder="e.g., Pengenalan OBE" value={topik} onChange={(e) => setTopik(e.target.value)} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="deskripsi">Deskripsi:</Label>
                        <Textarea id="deskripsi" placeholder="Masukkan deskripsi singkat topik pertemuan..." value={deskripsi} onChange={(e) => setDeskripsi(e.target.value)} required />
                    </div>
                    <div className="space-y-2">
                        <Label>Pilih CPMK:</Label>
                        <ScrollArea className="h-40 border rounded-md">
                            <div className="p-4 space-y-2">
                                {cpmkData.map((cpmk) => (
                                    <div key={cpmk.id} className="flex items-center gap-2">
                                        <Checkbox id={cpmk.id} checked={!!selectedCpmk[cpmk.id]} onCheckedChange={() => handleCpmkChange(cpmk.id)} />
                                        <Label htmlFor={cpmk.id}>{cpmk.label}</Label>
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>
                    </div>
                    <Button type="submit">Simpan</Button>
                </form>
            </CardContent>
          </Card>

          {pertemuanList.length > 0 && (
            <div className="w-full max-w-4xl mx-auto mt-8 border rounded-lg shadow-sm">
                <Table>
                    <TableHeader className="bg-primary/10">
                        <TableRow>
                            <TableHead className="font-bold text-primary">Pertemuan Ke</TableHead>
                            <TableHead className="font-bold text-primary">Topik</TableHead>
                            <TableHead className="font-bold text-primary">Deskripsi</TableHead>
                            <TableHead className="font-bold text-primary">CPMK</TableHead>
                            <TableHead className="font-bold text-primary">Aksi</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {pertemuanList.map((pertemuan) => (
                            <TableRow key={pertemuan.id}>
                                <TableCell>{pertemuan.pertemuanKe}</TableCell>
                                <TableCell>{pertemuan.topik}</TableCell>
                                <TableCell>{pertemuan.deskripsi}</TableCell>
                                <TableCell>{pertemuan.cpmk.join(", ")}</TableCell>
                                <TableCell>
                                  <Button variant="link" className="p-0 h-auto text-destructive" onClick={() => handleDelete(pertemuan.id)}>
                                      Hapus
                                  </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
          )}
        </>
      )}
    </div>
  );
}
