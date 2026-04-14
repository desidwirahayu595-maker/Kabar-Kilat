
"use client";

import React, { useState } from 'react';
import { Sparkles, Loader2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { summarizeNewsArticle } from '@/ai/flows/summarize-news-article';

interface AISummaryProps {
  content: string;
}

export function AISummary({ content }: AISummaryProps) {
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSummarize = async () => {
    setIsLoading(true);
    try {
      const result = await summarizeNewsArticle({ articleContent: content });
      setSummary(result.summary);
    } catch (error) {
      console.error("Summary error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="border-2 border-secondary/30 bg-accent shadow-none overflow-hidden">
      <CardHeader className="pb-3 border-b border-secondary/20 bg-secondary/10">
        <div className="flex items-center justify-between">
          <CardTitle className="text-primary flex items-center gap-2 text-lg font-headline">
            <Sparkles size={20} className="text-secondary fill-secondary" />
            Ringkasan Cerdas AI
          </CardTitle>
          {summary && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleSummarize} 
              disabled={isLoading}
              className="h-8 text-primary"
            >
              <RefreshCw size={14} className={`mr-1 ${isLoading ? 'animate-spin' : ''}`} />
              Segarkan
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        {!summary && !isLoading ? (
          <div className="text-center py-4">
            <p className="text-sm text-muted-foreground mb-4">
              Terlalu panjang untuk dibaca? Biarkan AI kami merangkumnya untuk Anda dalam hitungan detik.
            </p>
            <Button 
              onClick={handleSummarize} 
              className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
            >
              <Sparkles size={16} />
              Buat Ringkasan
            </Button>
          </div>
        ) : isLoading ? (
          <div className="flex flex-col items-center justify-center py-6 space-y-3">
            <Loader2 className="h-8 w-8 animate-spin text-secondary" />
            <p className="text-sm font-medium text-primary animate-pulse">Sedang menganalisis artikel...</p>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <p className="text-sm leading-relaxed text-foreground font-medium italic">
              "{summary}"
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
