'use client';

import Link from 'next/link';
import { GraduationCap, LogOut, User } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function DashboardHeader() {
  const { user, logout } = useAuthStore();

  return (
    <header className="sticky top-0 z-10 w-full border-b bg-white px-4 h-16 flex items-center justify-between">
      <Link href="/dashboard" className="flex items-center">
        <GraduationCap className="h-6 w-6 mr-2 text-primary" />
        <span className="font-bold text-xl hidden sm:inline">EduPlan</span>
      </Link>
      <div className="flex items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="ghost" size="sm" className="flex items-center gap-2" />}>
            <User className="h-4 w-4" />
            <span className="max-w-[100px] truncate hidden sm:inline">{user?.name}</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => logout()}>
              <LogOut className="mr-2 h-4 w-4" />
              <span>Logout</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
