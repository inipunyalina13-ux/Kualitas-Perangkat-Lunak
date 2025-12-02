"use client";
import { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowRightLeft } from "lucide-react";

// Definisikan tipe data
type CPL = {
  kode: string;
  nama: string;
};

type MataKuliah = {
  kode: string;
  nama: string;
};

type Mapping = Record<string, string[]>;

const CPL_STORAGE_KEY = 'cplData';
const MK_STORAGE_KEY = 'mataKuliahData';
const MAPPING_STORAGE_KEY = 'pemetaanCplMkData';

const initialMapping: Mapping = {
    "CPL1": ["INF601", "INF605"],
    "CPL2": ["INF603", "INF604", "INF606"],
    "CPL3": ["INF602", "INF607"],
    "CPL4": ["INF603", "INF606", "INF607"],
    "CPL5": ["INF604", "INF605"],
};

export default function PemetaanCplMkPage() {
  const [cplData, setCplData] = useState<CPL[]>([]);
  const [mataKuliahData, setMataKuliahData] = useState<MataKuliah[]>([]);
  const [mapping, setMapping] = useState<Mapping>({});

  useEffect(() => {
    // Load CPL data
    const savedCplData = localStorage.getItem(CPL_STORAGE_KEY);
    if (savedCplData) {
      setCplData(JSON.parse(savedCplData));
    }

    // Load Mata Kuliah data
    const savedMkData = localStorage.getItem(MK_STORAGE_KEY);
    if (savedMkData) {
      setMataKuliahData(JSON.parse(savedMkData));
    }

    // Load mapping data
    const savedMappingData = localStorage.getItem(MAPPING_STORAGE_KEY);
    if (savedMappingData) {
      setMapping(JSON.parse(savedMappingData));
    } else {
      setMapping(initialMapping);
    }
  }, []);

  const handleMappingChange = (cplKode: string, mkKode: string) => {
    const newMapping = { ...mapping };
    const currentMkForCpl = newMapping[cplKode] || [];
    
    if (currentMkForCpl.includes(mkKode)) {
      // Uncheck: remove mkKode from the array
      newMapping[cplKode] = currentMkForCpl.filter(kode => kode !== mkKode);
    } else {
      // Check: add mkKode to the array
      newMapping[cplKode] = [...currentMkForCpl, mkKode];
    }

    setMapping(newMapping);
    localStorage.setItem(MAPPING_STORAGE_KEY, JSON.stringify(newMapping));
  };


  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-md bg-primary/10 text-primary">
          <ArrowRightLeft className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold">Pemetaan CPL ke Mata Kuliah (MK)</h1>
      </div>
       <p className="mb-6 text-muted-foreground">
        Halaman ini digunakan untuk memetakan setiap Capaian Pembelajaran Lulusan (CPL) ke Mata Kuliah (MK) yang relevan. Perubahan disimpan secara otomatis.
      </p>

      <div className="overflow-x-auto border rounded-lg shadow-sm">
        <Table>
          <TableHeader className="bg-primary/10">
            <TableRow>
              <TableHead className="sticky left-0 z-10 font-bold bg-primary/10 text-primary whitespace-nowrap">CPL</TableHead>
              {mataKuliahData.map((mk) => (
                <TableHead key={mk.kode} className="font-bold text-center text-primary">{mk.kode}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {cplData.map((cpl) => (
              <TableRow key={cpl.kode}>
                <TableCell className="sticky left-0 z-10 font-medium bg-card">
                  <div className="w-40 break-words">
                      <p className="font-bold">{cpl.kode}</p>
                      <p className="text-xs text-muted-foreground">{cpl.nama}</p>
                  </div>
                </TableCell>
                {mataKuliahData.map((mk) => (
                  <TableCell key={mk.kode} className="text-center">
                    <Checkbox
                      checked={mapping[cpl.kode]?.includes(mk.kode) || false}
                      onCheckedChange={() => handleMappingChange(cpl.kode, mk.kode)}
                      aria-label={`Petakan ${cpl.kode} ke ${mk.kode}`}
                    />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
