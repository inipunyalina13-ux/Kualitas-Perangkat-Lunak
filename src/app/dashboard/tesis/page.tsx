"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { FileText } from "lucide-react";

type Tesis = {
  id: number;
  nim: string;
  nama: string;
  judul: string;
  pembimbing1: string;
  pembimbing2: string;
  status: string;
};

const TESIS_STORAGE_KEY = 'tesisData';

export default function TesisPage() {
  const [nim, setNim] = useState("");
  const [nama, setNama] = useState("");
  const [judul, setJudul] = useState("");
  const [pembimbing1, setPembimbing1] = useState("");
  const [pembimbing2, setPembimbing2] = useState("");
  const [status, setStatus] = useState("");
  const [tesisList, setTesisList] = useState<Tesis[]>([]);

  useEffect(() => {
    const savedData = localStorage.getItem(TESIS_STORAGE_KEY);
    if (savedData) {
        setTesisList(JSON.parse(savedData));
    }
  }, []);

  const updateTesisList = (newList: Tesis[]) => {
    setTesisList(newList);
    localStorage.setItem(TESIS_STORAGE_KEY, JSON.stringify(newList));
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nim || !nama || !judul || !pembimbing1 || !pembimbing2 || !status) {
      return;
    }
    const newTesis: Tesis = {
      id: Date.now(),
      nim,
      nama,
      judul,
      pembimbing1,
      pembimbing2,
      status,
    };
    updateTesisList([...tesisList, newTesis]);
    
    setNim("");
    setNama("");
    setJudul("");
    setPembimbing1("");
    setPembimbing2("");
    setStatus("");
  };

  const handleDelete = (id: number) => {
    updateTesisList(tesisList.filter(p => p.id !== id));
  };


  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-md bg-primary/10 text-primary">
          <FileText className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold">Data Tesis Mahasiswa</h1>
      </div>
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Input Data Tesis</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="nim">NIM</Label>
              <Input id="nim" placeholder="Masukkan NIM" value={nim} onChange={e => setNim(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nama">Nama Mahasiswa</Label>
              <Input id="nama" placeholder="Masukkan Nama Mahasiswa" value={nama} onChange={e => setNama(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="judul">Judul Tesis</Label>
              <Input id="judul" placeholder="Masukkan Judul Tesis" value={judul} onChange={e => setJudul(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pembimbing1">Pembimbing 1</Label>
              <Input id="pembimbing1" placeholder="Masukkan Nama Pembimbing 1" value={pembimbing1} onChange={e => setPembimbing1(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pembimbing2">Pembimbing 2</Label>
              <Input id="pembimbing2" placeholder="Masukkan Nama Pembimbing 2" value={pembimbing2} onChange={e => setPembimbing2(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select onValueChange={setStatus} value={status}>
                <SelectTrigger id="status">
                  <SelectValue placeholder="Pilih Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="proposal">Proposal</SelectItem>
                  <SelectItem value="seminar-hasil">Seminar Hasil</SelectItem>
                  <SelectItem value="sidang">Sidang</SelectItem>
                  <SelectItem value="lulus">Lulus</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="w-full">
              Simpan
            </Button>
          </form>
        </CardContent>
      </Card>

      {tesisList.length > 0 && (
        <div className="mt-8 border rounded-lg shadow-sm">
           <h2 className="p-4 text-xl font-bold">Data Tesis Tersimpan</h2>
           <Table>
            <TableHeader className="bg-primary/10">
              <TableRow>
                <TableHead className="font-bold text-primary">NIM</TableHead>
                <TableHead className="font-bold text-primary">Nama</TableHead>
                <TableHead className="font-bold text-primary">Judul Tesis</TableHead>
                <TableHead className="font-bold text-primary">Pembimbing 1</TableHead>
                <TableHead className="font-bold text-primary">Pembimbing 2</TableHead>
                <TableHead className="font-bold text-primary">Status</TableHead>
                <TableHead className="font-bold text-primary">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tesisList.map((tesis) => (
                <TableRow key={tesis.id}>
                  <TableCell>{tesis.nim}</TableCell>
                  <TableCell>{tesis.nama}</TableCell>
                  <TableCell>{tesis.judul}</TableCell>
                  <TableCell>{tesis.pembimbing1}</TableCell>
                  <TableCell>{tesis.pembimbing2}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        tesis.status === 'lulus' ? 'bg-green-100 text-green-800' :
                        tesis.status === 'sidang' ? 'bg-blue-100 text-blue-800' :
                        tesis.status === 'seminar-hasil' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                    }`}>
                        {tesis.status.replace('-', ' ')}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Button variant="link" className="p-0 h-auto text-destructive" onClick={() => handleDelete(tesis.id)}>
                        Hapus
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
