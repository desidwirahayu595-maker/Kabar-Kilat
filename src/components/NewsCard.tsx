
"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { NewsArticle } from '@/app/lib/news-data';

interface NewsCardProps {
  article: NewsArticle;
  isHero?: boolean;
}

export function NewsCard({ article, isHero = false }: NewsCardProps) {
  const formattedDate = format(new Date(article.publishedAt), 'EEEE, d MMMM yyyy', { locale: id });

  if (isHero) {
    return (
      <Link href={`/article/${article.id}`}>
        <Card className="group overflow-hidden border-none bg-card shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="relative h-[300px] md:h-[500px] w-full">
            <Image
              src={article.imageUrl}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              data-ai-hint={article.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 md:p-10 text-white space-y-4">
              <Badge className="bg-secondary text-secondary-foreground hover:bg-secondary/80">
                {article.category}
              </Badge>
              <h2 className="font-headline text-2xl md:text-4xl font-bold leading-tight line-clamp-2 group-hover:underline">
                {article.title}
              </h2>
              <p className="text-gray-200 line-clamp-2 max-w-2xl text-sm md:text-base">
                {article.excerpt}
              </p>
              <div className="flex items-center gap-2 text-xs md:text-sm text-gray-300">
                <span className="font-semibold">{article.author}</span>
                <span>•</span>
                <span>{formattedDate}</span>
              </div>
            </div>
          </div>
        </Card>
      </Link>
    );
  }

  return (
    <Link href={`/article/${article.id}`}>
      <Card className="group h-full overflow-hidden border-none bg-card shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={article.imageHint}
          />
          <div className="absolute top-2 left-2">
            <Badge className="bg-primary/90 text-primary-foreground backdrop-blur-sm">
              {article.category}
            </Badge>
          </div>
        </div>
        <CardContent className="p-4 flex-grow">
          <h3 className="font-headline text-lg font-bold leading-snug line-clamp-2 group-hover:text-primary transition-colors">
            {article.title}
          </h3>
          <p className="mt-2 text-muted-foreground text-sm line-clamp-3">
            {article.excerpt}
          </p>
        </CardContent>
        <CardFooter className="px-4 pb-4 pt-0 text-[11px] text-muted-foreground flex justify-between">
          <span className="font-medium">{article.author}</span>
          <span>{formattedDate}</span>
        </CardFooter>
      </Card>
    </Link>
  );
}
