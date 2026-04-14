
"use client";

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Navbar } from '@/components/Navbar';
import { NEWS_ARTICLES } from '@/app/lib/news-data';
import { format } from 'date-fns';
import { id as localeId } from 'date-fns/locale';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Share2, Bookmark, Clock, User } from 'lucide-react';
import { AISummary } from '@/components/AI-Summary';

export default function ArticlePage() {
  const { id } = useParams();
  const router = useRouter();
  const article = NEWS_ARTICLES.find((a) => a.id === id);

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h1 className="text-2xl font-bold mb-4">Artikel Tidak Ditemukan</h1>
        <Button onClick={() => router.push('/')}>Kembali ke Beranda</Button>
      </div>
    );
  }

  const formattedDate = format(new Date(article.publishedAt), 'EEEE, d MMMM yyyy, HH:mm', { locale: localeId });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <article className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <Button variant="ghost" className="text-primary gap-2" onClick={() => router.back()}>
            <ChevronLeft size={20} /> Kembali
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" className="rounded-full">
              <Share2 size={18} />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full">
              <Bookmark size={18} />
            </Button>
          </div>
        </div>

        <header className="mb-10 space-y-6">
          <Badge className="bg-secondary text-secondary-foreground text-sm py-1 px-3">
            {article.category}
          </Badge>
          <h1 className="font-headline text-3xl md:text-5xl font-bold text-primary leading-tight">
            {article.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground border-y py-4">
            <div className="flex items-center gap-2">
              <User size={16} className="text-primary" />
              <span className="font-semibold text-foreground">{article.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-primary" />
              <span>{formattedDate} WIB</span>
            </div>
          </div>
        </header>

        <div className="relative aspect-video w-full rounded-2xl overflow-hidden mb-10 shadow-lg">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            priority
            className="object-cover"
            data-ai-hint={article.imageHint}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div className="prose prose-lg max-w-none text-foreground/90 font-body leading-relaxed">
              {article.content.split('\n\n').map((paragraph, index) => (
                <p key={index} className="mb-6 first-letter:text-5xl first-letter:font-bold first-letter:text-primary first-letter:mr-3 first-letter:float-left">
                  {paragraph}
                </p>
              ))}
            </div>
            
            <div className="pt-10 border-t">
              <h3 className="font-headline text-xl font-bold mb-6 text-primary">Tag Populer</h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="hover:bg-accent cursor-pointer">#{article.category}</Badge>
                <Badge variant="outline" className="hover:bg-accent cursor-pointer">#BeritaTerkini</Badge>
                <Badge variant="outline" className="hover:bg-accent cursor-pointer">#IndonesiaHariIni</Badge>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-8">
            <div className="sticky top-24">
              <AISummary content={article.content} />
              
              <div className="mt-8 p-6 bg-card rounded-2xl border shadow-sm">
                <h4 className="font-headline font-bold mb-4 text-primary">Baca Juga</h4>
                <div className="space-y-4">
                  {NEWS_ARTICLES.filter(a => a.id !== article.id).slice(0, 3).map((a) => (
                    <div key={a.id} className="group">
                      <p className="text-xs text-secondary font-bold uppercase mb-1">{a.category}</p>
                      <h5 className="font-headline text-sm font-semibold group-hover:text-primary transition-colors line-clamp-2 cursor-pointer" onClick={() => router.push(`/article/${a.id}`)}>
                        {a.title}
                      </h5>
                      <div className="h-px bg-border mt-3" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </article>
      
      <footer className="bg-muted/30 border-t py-8 mt-16 text-center">
        <p className="text-sm text-muted-foreground">© 2024 Kabar Kilat - Berita Terkini & Akurat</p>
      </footer>
    </div>
  );
}
