"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Briefcase } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";

const cpmkData = [
    { id: "cpmk1", label: "CPMK1" },
    { id: "cpmk2", label: "CPMK2" },
    { id: "cpmk3", label: "CPMK3" },
    { id: "cpmk4", label: "CPMK4" },
    { id: "cpmk5", label: "CPMK5" },
    { id: "cpmk6", label: "CPMK6" },
    { id: "cpmk7", label: "CPMK7" },
];

export default function PertemuanPage() {
    return (
        <div className="p-8">
            <div className="flex items-center gap-2 mb-6">
                <div className="p-2 rounded-md bg-primary/10 text-primary">
                    <Briefcase className="w-6 h-6" />
                </div>
                <h1 className="text-2xl font-bold">Pertemuan Mata Kuliah</h1>
            </div>

            <Card className="w-full max-w-2xl mx-auto shadow-lg">
                <CardHeader>
                    <CardTitle>Tambah Pertemuan</CardTitle>
                </CardHeader>
                <CardContent>
                    <form className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="pertemuan-ke">Pertemuan Ke:</Label>
                            <Input id="pertemuan-ke" placeholder="e.g., 1" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="topik">Topik:</Label>
                            <Input id="topik" placeholder="e.g., Pengenalan OBE" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="deskripsi">Deskripsi:</Label>
                            <Textarea id="deskripsi" placeholder="Masukkan deskripsi singkat topik pertemuan..." />
                        </div>
                        <div className="space-y-2">
                            <Label>Pilih CPMK:</Label>
                            <ScrollArea className="h-40 border rounded-md">
                                <div className="p-4 space-y-2">
                                    {cpmkData.map((cpmk) => (
                                        <div key={cpmk.id} className="flex items-center gap-2">
                                            <Checkbox id={cpmk.id} />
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
        </div>
    );
}
