"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
  SidebarFooter
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Home,
  Book,
  FileText,
  Users,
  Briefcase,
  BookOpen,
  ClipboardList,
  Target,
  File,
  Settings,
  LogOut,
  ChevronDown
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar>
        <SidebarHeader>
          <h2 className="text-xl font-bold text-white">OBE S2</h2>
        </SidebarHeader>
        <SidebarSeparator />
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard" isActive>
                <Home />
                Dashboard
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="#">
                <Target />
                CPL
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="#">
                <Book />
                Mata Kuliah
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="#">
                <Users />
                Pemetaan
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="#">
                <Briefcase />
                Pertemuan
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="#">
                <ClipboardList />
                Nilai CPMK
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton href="#">
                    <BookOpen />
                    RPS
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton href="#">
                    <FileText />
                    Tesis
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton href="#">
                    <File />
                    Laporan
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton href="#">
                    <Settings />
                    Pengaturan
                </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
                <SidebarMenuButton href="#">
                    <BookOpen />
                    Kurikulum
                </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter>
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton href="/login">
                        <LogOut />
                        Keluar
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="p-8">
        <div className="flex items-center gap-2 mb-4">
            <Home className="text-gray-600" />
            <h1 className="text-2xl font-bold">Dashboard OBE S2 Informatika</h1>
        </div>
        
        <p className="mb-8 text-muted-foreground">
          Selamat datang di sistem OBE S2 Informatika. Gunakan menu di kiri
          untuk mengelola CPL, Mata Kuliah, Penilaian, dan Tesis.
        </p>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="shadow-lg bg-[#1E3A8A] text-white">
            <CardHeader>
              <CardTitle className="text-5xl font-bold text-center">5</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-center">Capaian Pembelajaran Lulusan (CPL)</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg bg-[#3B82F6] text-white">
            <CardHeader>
              <CardTitle className="text-5xl font-bold text-center">7</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-center">Mata Kuliah</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg bg-[#60A5FA] text-white">
            <CardHeader>
              <CardTitle className="text-5xl font-bold text-center">2</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-center">Tesis Aktif</p>
            </CardContent>
          </Card>
        </div>
      </SidebarInset>
    </div>
  );
}
