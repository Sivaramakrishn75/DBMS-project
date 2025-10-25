import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserNav } from '@/components/layout/user-nav';
import { Button } from '../ui/button';
import Link from 'next/link';
import { Shield } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Header() {
  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <SidebarTrigger className={cn('md:hidden')} />
       <div className="hidden items-center gap-2 md:flex">
         <Shield className="h-6 w-6 text-primary" />
         <h1 className="text-lg font-bold">Kabaddi Konnect</h1>
       </div>

      <div className="ml-auto hidden md:flex">
        <UserNav />
      </div>
    </header>
  );
}
