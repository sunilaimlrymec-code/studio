'use client';

import { usePathname } from 'next/navigation';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  Bell,
  Home,
  MessageSquare,
  ShieldCheck,
  User,
  Settings,
  LogOut,
} from 'lucide-react';
import Link from 'next/link';
import { UserAvatar } from './user-avatar';
import { Separator } from './ui/separator';
import { useAuth, useUser } from '@/firebase';

const navItems = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/messages', icon: MessageSquare, label: 'Messages' },
  { href: '/notifications', icon: Bell, label: 'Notifications' },
  { href: '/moderation', icon: ShieldCheck, label: 'Moderation' },
];

export function MainSidebar() {
  const pathname = usePathname();
  const { user } = useUser();
  const auth = useAuth();

  const handleLogout = () => {
    auth.signOut();
  }

  return (
    <>
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2">
          <svg
            className="w-8 h-8 text-primary"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="50" cy="50" r="32" stroke="currentColor" strokeWidth="5" />
            <path
              d="M68 50C68 59.9411 59.9411 68 50 68"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M80 50C80 66.5685 66.5685 80 50 80"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-bold text-xl font-headline group-data-[collapsible=icon]:hidden">
            EchoSphere
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="p-4">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={
                  item.href === '/'
                    ? pathname === item.href
                    : pathname.startsWith(item.href)
                }
                tooltip={{ children: item.label }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
           {user && <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(`/profile/${user.uid}`)}
                tooltip={{ children: 'Profile' }}
              >
                <Link href={`/profile/${user.uid}`}>
                  <User />
                  <span>Profile</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>}
        </SidebarMenu>
      </SidebarContent>

      <Separator className="my-2" />

      <SidebarFooter className="p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith('/settings')}
              tooltip={{ children: 'Settings' }}
            >
              <Link href="#">
                <Settings />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip={{ children: 'Logout' }} onClick={handleLogout}>
              <Link href="/login">
                <LogOut />
                <span>Logout</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <Separator className="my-4" />
        {user && (
          <div className="flex items-center gap-3 group-data-[collapsible=icon]:justify-center">
            <UserAvatar userId={user.uid} />
            <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                <span className="font-semibold text-sm">{user.displayName || user.email}</span>
                <span className="text-xs text-muted-foreground">@{user.email}</span>
            </div>
        </div>
        )}
      </SidebarFooter>
    </>
  );
}
