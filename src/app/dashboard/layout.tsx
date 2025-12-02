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
  SidebarFooter,
  useSidebar
} from "@/components/ui/sidebar";
import {
  Home,
  Book,
  FileText,
  Users,
  UserCheck,
  Briefcase,
  BookOpen,
  ClipboardList,
  Target,
  File,
  Settings,
  LogOut,
  ArrowRightLeft,
  GraduationCap
} from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  const handleLinkClick = () => {
    setOpenMobile(false);
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar>
        <SidebarHeader>
          <Link href="/dashboard" className="text-xl font-bold text-white" onClick={handleLinkClick}>
            OBE S2
          </Link>
        </SidebarHeader>
        <SidebarSeparator />
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard" asChild isActive={pathname === '/dashboard'}>
                <Link href="/dashboard" onClick={handleLinkClick}>
                    <Home />
                    Dashboard
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/cpl" asChild isActive={pathname.startsWith('/dashboard/cpl')}>
                <Link href="/dashboard/cpl" onClick={handleLinkClick}>
                    <Target />
                    CPL
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/pl" asChild isActive={pathname.startsWith('/dashboard/pl')}>
                <Link href="/dashboard/pl" onClick={handleLinkClick}>
                  <UserCheck />
                  PL
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/kurikulum" asChild isActive={pathname.startsWith('/dashboard/kurikulum')}>
                <Link href="/dashboard/kurikulum" onClick={handleLinkClick}>
                  <BookOpen />
                  Kurikulum
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/matakuliah" asChild isActive={pathname.startsWith('/dashboard/matakuliah')}>
                <Link href="/dashboard/matakuliah" onClick={handleLinkClick}>
                  <Book />
                  Mata Kuliah
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/cpmk" asChild isActive={pathname.startsWith('/dashboard/cpmk')}>
                <Link href="/dashboard/cpmk" onClick={handleLinkClick}>
                  <GraduationCap />
                  CPMK
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/pemetaan-cpl-pl" asChild isActive={pathname.startsWith('/dashboard/pemetaan-cpl-pl')}>
                <Link href="/dashboard/pemetaan-cpl-pl" onClick={handleLinkClick}>
                  <ArrowRightLeft />
                  Pemetaan CPL-PL
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/pemetaan-cpl-mk" asChild isActive={pathname.startsWith('/dashboard/pemetaan-cpl-mk')}>
                <Link href="/dashboard/pemetaan-cpl-mk" onClick={handleLinkClick}>
                  <ArrowRightLeft />
                  Pemetaan CPL-MK
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/pemetaan-cpmk-cpl" asChild isActive={pathname.startsWith('/dashboard/pemetaan-cpmk-cpl')}>
                <Link href="/dashboard/pemetaan-cpmk-cpl" onClick={handleLinkClick}>
                  <ArrowRightLeft />
                  Pemetaan CPMK-CPL
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/nilaicpmk" asChild isActive={pathname.startsWith('/dashboard/nilaicpmk')}>
                <Link href="/dashboard/nilaicpmk" onClick={handleLinkClick}>
                  <ClipboardList />
                  Nilai CPMK
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton href="/dashboard/rps" asChild isActive={pathname.startsWith('/dashboard/rps')}>
                    <Link href="/dashboard/rps" onClick={handleLinkClick}>
                        <FileText />
                        RPS
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton href="/dashboard/tesis" asChild isActive={pathname.startsWith('/dashboard/tesis')}>
                    <Link href="/dashboard/tesis" onClick={handleLinkClick}>
                        <FileText />
                        Tesis
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton href="/dashboard/laporan" asChild isActive={pathname.startsWith('/dashboard/laporan')}>
                    <Link href="/dashboard/laporan" onClick={handleLinkClick}>
                        <File />
                        Laporan
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard/pengaturan" asChild isActive={pathname.startsWith('/dashboard/pengaturan')}>
                <Link href="/dashboard/pengaturan" onClick={handleLinkClick}>
                  <Settings />
                  Pengaturan
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter>
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton href="/login" asChild>
                        <Link href="/login" onClick={handleLinkClick}>
                            <LogOut />
                            Logout
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </div>
  );
}
