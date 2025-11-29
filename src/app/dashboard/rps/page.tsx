"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { BookOpen, FileText } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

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

export default function RPSPage() {
  const [selectedMataKuliah, setSelectedMataKuliah] = useState("");

  const getSelectedMataKuliah = () => {
      return mataKuliahData.find(mk => mk.kode === selectedMataKuliah);
  }

  const selectedMK = getSelectedMataKuliah();

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-md bg-primary/10 text-primary">
          <BookOpen className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold">Generate RPS Otomatis</h1>
      </div>

      <Card className="shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <label htmlFor="mata-kuliah-select" className="text-sm font-medium">
              Pilih Mata Kuliah:
            </label>
            <Select onValueChange={setSelectedMataKuliah} value={selectedMataKuliah}>
              <SelectTrigger id="mata-kuliah-select" className="w-[400px]">
                <SelectValue placeholder="-- pilih --" />
              </SelectTrigger>
              <SelectContent>
                {mataKuliahData.map((mk) => (
                  <SelectItem key={mk.kode} value={mk.kode}>
                    {mk.nama}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {selectedMataKuliah && selectedMK && (
          <Card className="mt-8 shadow-lg">
              <CardHeader>
                  <CardTitle>Detail RPS</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-4">
                      <div className="space-y-2">
                          <Label>Nama Mata Kuliah</Label>
                          <Input value={selectedMK.nama} disabled />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                              <Label>Kode Mata Kuliah</Label>
                              <Input value={selectedMK.kode} disabled />
                          </div>
                           <div className="space-y-2">
                              <Label>SKS</Label>
                              <Input value={selectedMK.sks} disabled />
                          </div>
                      </div>
                      <div className="space-y-2">
                          <Label htmlFor="dosen">Dosen Pengampu</Label>
                          <Input id="dosen" placeholder="Masukkan nama dosen" />
                      </div>
                  </div>
                   <div className="space-y-4">
                       <div className="space-y-2">
                          <Label htmlFor="cpl">CPL Prodi</Label>
                          <Textarea id="cpl" placeholder="CPL yang dibebankan pada mata kuliah" className="h-24"/>
                      </div>
                      <div className="space-y-2">
                          <Label htmlFor="cpmk">CPMK</Label>
                          <Textarea id="cpmk" placeholder="Capaian pembelajaran mata kuliah" className="h-24"/>
                      </div>
                   </div>
              </CardContent>
              <CardFooter>
                  <Button>
                      <FileText className="mr-2"/>
                      Generate RPS
                  </Button>
              </CardFooter>
          </Card>
      )}
    </div>
  );
}
