"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { BookOpen, PlusCircle } from "lucide-react";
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

const KURIKULUM_STORAGE_KEY = 'kurikulumData';

const initialKurikulumData = [
  {
    no: 1,
    nama: "Kurikulum Informatika 2025",
    semester: "Ganjil",
    tahun: "2025/2026",
  },
  {
    no: 2,
    nama: "Kurikulum Informatika 2024",
    semester: "Ganjil",
    tahun: "2024/2025",
  },
  {
    no: 3,
    nama: "Kurikulum Informatika 2023",
    semester: "Ganjil",
    tahun: "2023/2024",
  },
  {
    no: 4,
    nama: "Kurikulum Informatika 2022",
    semester: "Genap",
    tahun: "2022/2023",
  },
];

type Kurikulum = {
  no: number;
  nama: string;
  semester: string;
  tahun: string;
};

export default function KurikulumPage() {
  const [kurikulumData, setKurikulumData] = useState<Kurikulum[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [newKurikulum, setNewKurikulum] = useState({
    nama: "",
    semester: "",
    tahun: "",
  });

  const [editingNo, setEditingNo] = useState<number | null>(null);
  const [editingData, setEditingData] = useState<Omit<Kurikulum, 'no'> | null>(null);

  useEffect(() => {
    const savedData = localStorage.getItem(KURIKULUM_STORAGE_KEY);
    if (savedData) {
      setKurikulumData(JSON.parse(savedData));
    } else {
      setKurikulumData(initialKurikulumData);
    }
  }, []);

  const updateAndSaveData = (newData: Kurikulum[]) => {
    setKurikulumData(newData);
    localStorage.setItem(KURIKULUM_STORAGE_KEY, JSON.stringify(newData));
  };

  const handleInputChange = (field: keyof typeof newKurikulum, value: string) => {
    setNewKurikulum((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddKurikulum = () => {
    if (!newKurikulum.nama || !newKurikulum.semester || !newKurikulum.tahun) {
      return;
    }
    const newEntry: Kurikulum = {
      no: kurikulumData.length > 0 ? Math.max(...kurikulumData.map(k => k.no)) + 1 : 1,
      ...newKurikulum,
    };
    const newData = [newEntry, ...kurikulumData];
    updateAndSaveData(newData);
    setNewKurikulum({ nama: "", semester: "", tahun: "" });
    setShowForm(false);
  };
  
  const handleDelete = (no: number) => {
    const newData = kurikulumData.filter(item => item.no !== no);
    updateAndSaveData(newData);
  };

  const handleEdit = (kurikulum: Kurikulum) => {
    setEditingNo(kurikulum.no);
    setEditingData({
      nama: kurikulum.nama,
      semester: kurikulum.semester,
      tahun: kurikulum.tahun,
    });
  };

  const handleCancelEdit = () => {
    setEditingNo(null);
    setEditingData(null);
  };

  const handleUpdate = () => {
    if (!editingData || editingNo === null) return;
    const newData = kurikulumData.map(item => 
        item.no === editingNo ? { no: item.no, ...editingData } : item
    );
    updateAndSaveData(newData);
    handleCancelEdit();
  };
  
  const handleEditingInputChange = (field: keyof Omit<Kurikulum, 'no'>, value: string) => {
    if (editingData) {
        setEditingData(prev => ({...prev!, [field]: value}));
    }
  }


  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-md bg-primary/10 text-primary">
          <BookOpen className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold">Kurikulum</h1>
      </div>
      <p className="mb-6 text-muted-foreground">
        Halaman ini menampilkan struktur kurikulum dan mata kuliah terkait.
      </p>

      {!showForm && (
        <Button className="mb-6" onClick={() => setShowForm(true)}>
          <PlusCircle className="w-4 h-4 mr-2" />
          Tambah Kurikulum Baru
        </Button>
      )}

      {showForm && (
        <Card className="mb-8 shadow-md">
          <CardHeader>
            <CardTitle>Tambah Kurikulum Baru</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="nama-kurikulum">Nama Kurikulum</Label>
                <Input
                  id="nama-kurikulum"
                  value={newKurikulum.nama}
                  onChange={(e) => handleInputChange("nama", e.target.value)}
                  placeholder="e.g. Kurikulum Informatika 2026"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="semester-aktif">Semester Aktif</Label>
                <Select
                  value={newKurikulum.semester}
                  onValueChange={(value) => handleInputChange("semester", value)}
                >
                  <SelectTrigger id="semester-aktif">
                    <SelectValue placeholder="Pilih Semester" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Ganjil">Ganjil</SelectItem>
                    <SelectItem value="Genap">Genap</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="tahun-akademik">Tahun Akademik</Label>
                <Input
                  id="tahun-akademik"
                  value={newKurikulum.tahun}
                  onChange={(e) => handleInputChange("tahun", e.target.value)}
                  placeholder="e.g. 2026/2027"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setShowForm(false)}>
                Batal
              </Button>
              <Button onClick={handleAddKurikulum}>Simpan</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="border rounded-lg shadow-sm">
        <Table>
          <TableHeader className="bg-primary/10">
            <TableRow>
              <TableHead className="w-[50px] font-bold text-primary">No</TableHead>
              <TableHead className="font-bold text-primary">Nama Kurikulum</TableHead>
              <TableHead className="font-bold text-primary">Semester Aktif</TableHead>
              <TableHead className="font-bold text-primary">Tahun Akademik</TableHead>
              <TableHead className="w-[150px] font-bold text-primary text-center">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {kurikulumData.map((item, index) => (
              <TableRow key={item.no}>
                {editingNo === item.no && editingData ? (
                  <>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>
                      <Input value={editingData.nama} onChange={e => handleEditingInputChange('nama', e.target.value)} />
                    </TableCell>
                    <TableCell>
                      <Select value={editingData.semester} onValueChange={value => handleEditingInputChange('semester', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Ganjil">Ganjil</SelectItem>
                          <SelectItem value="Genap">Genap</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                        <Input value={editingData.tahun} onChange={e => handleEditingInputChange('tahun', e.target.value)} />
                    </TableCell>
                    <TableCell className="space-x-2 text-center">
                      <Button variant="outline" size="sm" onClick={handleUpdate}>Simpan</Button>
                      <Button variant="ghost" size="sm" onClick={handleCancelEdit}>Batal</Button>
                    </TableCell>
                  </>
                ) : (
                  <>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{item.nama}</TableCell>
                    <TableCell>{item.semester}</TableCell>
                    <TableCell>{item.tahun}</TableCell>
                    <TableCell className="space-x-2 text-center">
                      <Button variant="outline" size="sm" className="bg-yellow-400 hover:bg-yellow-500 text-black" onClick={() => handleEdit(item)}>
                        Edit
                      </Button>
                      <Button variant="destructive" size="sm" onClick={() => handleDelete(item.no)}>
                        Hapus
                      </Button>
                    </TableCell>
                  </>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
