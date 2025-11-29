"use client";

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
import { FileText } from "lucide-react";

export default function TesisPage() {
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
                <form className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="nim">NIM</Label>
                        <Input id="nim" placeholder="Masukkan NIM" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="nama">Nama Mahasiswa</Label>
                        <Input id="nama" placeholder="Masukkan Nama Mahasiswa" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="judul">Judul Tesis</Label>
                        <Input id="judul" placeholder="Masukkan Judul Tesis" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="pembimbing1">Pembimbing 1</Label>
                        <Input id="pembimbing1" placeholder="Masukkan Nama Pembimbing 1" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="pembimbing2">Pembimbing 2</Label>
                        <Input id="pembimbing2" placeholder="Masukkan Nama Pembimbing 2" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="status">Status</Label>
                        <Select>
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
                    <Button type="submit" className="w-full">Simpan</Button>
                </form>
            </CardContent>
        </Card>
    </div>
  );
}
