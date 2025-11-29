"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarFooter
} from "@/components/ui/sidebar";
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
  LogOut
} from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen">
      <Sidebar>
        <SidebarHeader>
          <Link href="/dashboard" className="text-xl font-bold text-white">
            OBE S2
          </Link>
        </SidebarHeader>
        <SidebarSeparator />
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard" asChild isActive={pathname === '/dashboard'}>
                <Link href="/dashboard">
                    <Home />
                    Dashboard
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/cpl" asChild isActive={pathname.startsWith('/dashboard/cpl')}>
                <Link href="/dashboard/cpl">
                    <Target />
                    CPL
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/matakuliah" asChild isActive={pathname.startsWith('/dashboard/matakuliah')}>
                <Link href="/dashboard/matakuliah">
                  <Book />
                  Mata Kuliah
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/pemetaan" asChild isActive={pathname.startsWith('/dashboard/pemetaan')}>
                <Link href="/dashboard/pemetaan">
                  <Users />
                  Pemetaan
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/pertemuan" asChild isActive={pathname.startsWith('/dashboard/pertemuan')}>
                <Link href="/dashboard/pertemuan">
                  <Briefcase />
                  Pertemuan
                </Link>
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
                    <SidebarMenuButton href="/login" asChild>
                        <Link href="/login">
                            <LogOut />
                            Keluar
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}
