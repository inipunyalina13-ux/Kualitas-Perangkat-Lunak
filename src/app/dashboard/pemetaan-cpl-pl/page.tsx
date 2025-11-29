"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowRightLeft } from "lucide-react";

const pemetaanData = [
  { cpl: "CPL1", pl: "PL3, PL4" },
  { cpl: "CPL2", pl: "PL1, PL2" },
  { cpl: "CPL3", pl: "PL2, PL4" },
  { cpl: "CPL4", pl: "PL1, PL3" },
  { cpl: "CPL5", pl: "PL1" },
];

export default function PemetaanCplPlPage() {
  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-md bg-primary/10 text-primary">
          <ArrowRightLeft className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold">Pemetaan CPL ke PL</h1>
      </div>
      <p className="mb-6 text-muted-foreground">
        Halaman ini menampilkan bagaimana setiap Capaian Pembelajaran Lulusan (CPL) dipetakan ke Profil Lulusan (PL).
      </p>

      <div className="border rounded-lg shadow-sm">
        <Table>
          <TableHeader className="bg-primary/10">
            <TableRow>
              <TableHead className="w-[150px] font-bold text-primary">Kode CPL</TableHead>
              <TableHead className="font-bold text-primary">Dipetakan ke PL</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pemetaanData.map((item) => (
              <TableRow key={item.cpl}>
                <TableCell className="font-medium">{item.cpl}</TableCell>
                <TableCell>{item.pl}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
