'use client';

import React from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  Bot,
  HeartHandshake,
  LayoutDashboard,
  LogIn,
  Target,
  Trophy,
  UserCircle,
} from 'lucide-react';
import {EcoNudgeLogo} from '../icons';
import {Button} from '../ui/button';

const navItems = [
  {href: '/', label: 'Dashboard', icon: LayoutDashboard},
  {href: '/challenges', label: 'Challenges', icon: Target},
  {href: '/impact', label: 'My Impact', icon: Trophy},
  {href: '/community', label: 'Community', icon: HeartHandshake},
  {href: '/chatbot', label: 'AI Chatbot', icon: Bot},
];

const bottomNavItems = [
  {href: '/profile', label: 'Profile', icon: UserCircle},
  {href: '/auth', label: 'Sign In', icon: LogIn},
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center justify-between">
          <Button variant="ghost" asChild className="p-1 h-auto">
            <Link href="/" className="flex items-center gap-2">
              <EcoNudgeLogo className="size-6 text-primary" />
              <span className="text-lg font-semibold tracking-tight">
                EcoNudge
              </span>
            </Link>
          </Button>
          <SidebarTrigger />
        </div>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>
        <SidebarMenu>
          {navItems.map(item => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                as={Link}
                href={item.href}
                isActive={pathname === item.href}
                tooltip={{
                  children: item.label,
                }}
              >
                <item.icon />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarSeparator />
      <SidebarContent>
        <SidebarMenu>
          {bottomNavItems.map(item => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                as={Link}
                href={item.href}
                isActive={pathname === item.href}
                tooltip={{
                  children: item.label,
                }}
              >
                <item.icon />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
