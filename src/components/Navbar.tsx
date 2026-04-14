
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Menu, X, Newspaper } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Newspaper size={24} />
            </div>
            <span className="font-headline text-2xl font-bold tracking-tight text-primary">Kabar Kilat</span>
          </Link>

          <div className="hidden flex-1 max-w-md md:flex">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Cari berita..."
                className="pl-10 bg-background/50 focus:bg-background"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 font-medium text-sm">
            <Link href="/" className="hover:text-primary transition-colors">Terkini</Link>
            <Link href="#" className="hover:text-primary transition-colors">Politik</Link>
            <Link href="#" className="hover:text-primary transition-colors">Ekonomi</Link>
            <Link href="#" className="hover:text-primary transition-colors">Hiburan</Link>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="md:hidden">
              <Search size={20} />
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
            <Button className="hidden md:flex bg-primary hover:bg-primary/90">Berlangganan</Button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t bg-card p-4 space-y-4 animate-in slide-in-from-top duration-300">
          <div className="grid gap-4">
            <Link href="/" className="text-lg font-medium px-2 py-1">Terkini</Link>
            <Link href="#" className="text-lg font-medium px-2 py-1">Politik</Link>
            <Link href="#" className="text-lg font-medium px-2 py-1">Ekonomi</Link>
            <Link href="#" className="text-lg font-medium px-2 py-1">Hiburan</Link>
          </div>
          <Button className="w-full bg-primary">Berlangganan</Button>
        </div>
      )}
    </nav>
  );
}
