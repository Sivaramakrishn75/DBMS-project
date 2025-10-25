'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Swords,
  Users,
  Trophy,
  Newspaper,
  MessagesSquare,
  Cog,
  Ticket,
  Hotel,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { UserNav } from './user-nav';

const menuItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/matches', label: 'Matches', icon: Swords },
  { href: '/teams', label: 'Teams', icon: Users },
  { href: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { href: '/news', label: 'News', icon: Newspaper },
  { href: '/community', label: 'Community', icon: MessagesSquare },
  { href: '/tickets', label: 'Tickets', icon: Ticket },
  { href: '/hotels', label: 'Hotels', icon: Hotel },
];

const adminItems = [
    { href: '/admin', label: 'Admin Panel', icon: Cog },
]

export function AppSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    // Make dashboard only active on exact match
    if (href === '/') {
      return pathname === href;
    }
    // For other links, check if the path starts with the href
    return pathname.startsWith(href);
  };

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader className="h-16">
        <div
          className={cn(
            'flex items-center gap-2',
            'group-data-[collapsible=icon]:h-10 group-data-[collapsible=icon]:w-10 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:justify-center'
          )}
        >
          <Trophy className="h-8 w-8 min-w-8 text-primary" />
          <h1 className="font-bold text-xl font-headline group-data-[collapsible=icon]:hidden">
            Kabaddi Konnect
          </h1>
        </div>
      </SidebarHeader>
      <SidebarContent className="flex-grow p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={isActive(item.href)}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {adminItems.map((item) => (
             <SidebarMenuItem key={item.href}>
             <SidebarMenuButton
               asChild
               isActive={isActive(item.href)}
               tooltip={item.label}
             >
               <Link href={item.href}>
                 <item.icon />
                 <span>{item.label}</span>
               </Link>
             </SidebarMenuButton>
           </SidebarMenuItem>
          ))}
          <div className="mt-auto group-data-[collapsible=icon]:hidden">
             <UserNav />
          </div>
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
