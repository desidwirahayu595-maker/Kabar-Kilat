
import React from 'react';
import { Navbar } from '@/components/Navbar';
import { NewsCard } from '@/components/NewsCard';
import { NEWS_ARTICLES } from '@/app/lib/news-data';
import { ArrowRight, Flame } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const heroArticle = NEWS_ARTICLES[0];
  const otherArticles = NEWS_ARTICLES.slice(1);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-headline text-3xl font-bold text-primary flex items-center gap-2">
              <Flame className="text-orange-500 fill-orange-500" size={28} />
              Berita Utama
            </h2>
            <Link href="#" className="text-sm font-medium text-secondary hover:underline flex items-center gap-1">
              Lihat Semua <ArrowRight size={16} />
            </Link>
          </div>
          <NewsCard article={heroArticle} isHero />
        </section>

        <section>
          <div className="flex items-center justify-between mb-8 border-b-2 border-primary/10 pb-2">
            <h2 className="font-headline text-2xl font-bold text-primary">Terkini</h2>
            <div className="flex gap-4 text-sm">
              <span className="font-semibold text-primary cursor-pointer border-b-2 border-primary pb-2">Terbaru</span>
              <span className="text-muted-foreground cursor-pointer hover:text-primary transition-colors">Populer</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherArticles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        </section>

        <section className="mt-16 bg-primary rounded-2xl p-8 md:p-12 text-white overflow-hidden relative">
          <div className="relative z-10 max-w-2xl">
            <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">
              Dapatkan Informasi Terupdate Langsung di Email Anda
            </h2>
            <p className="text-primary-foreground/80 mb-8 text-lg">
              Langganan buletin harian kami untuk berita pilihan, analisis mendalam, dan ringkasan cerdas setiap pagi.
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Alamat Email Anda" 
                className="flex-grow px-6 py-4 rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                required
              />
              <button 
                type="submit" 
                className="bg-secondary text-secondary-foreground font-bold px-8 py-4 rounded-xl hover:bg-secondary/90 transition-all shadow-lg"
              >
                Langganan Sekarang
              </button>
            </form>
          </div>
          <div className="absolute top-0 right-0 h-full w-1/2 opacity-10 pointer-events-none">
            <NewspaperIcon className="w-full h-full transform translate-x-1/4 translate-y-1/4 rotate-12" />
          </div>
        </section>
      </main>

      <footer className="bg-card border-t py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-4">
              <Link href="/" className="flex items-center gap-2">
                <span className="font-headline text-2xl font-bold text-primary">Kabar Kilat</span>
              </Link>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Menyajikan berita terkini, akurat, dan terpercaya dari seluruh penjuru Indonesia dengan sentuhan teknologi AI.
              </p>
            </div>
            <div>
              <h4 className="font-headline font-bold mb-6 text-primary">Kategori</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary">Nasional</Link></li>
                <li><Link href="#" className="hover:text-primary">Internasional</Link></li>
                <li><Link href="#" className="hover:text-primary">Teknologi</Link></li>
                <li><Link href="#" className="hover:text-primary">Ekonomi</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-headline font-bold mb-6 text-primary">Perusahaan</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary">Tentang Kami</Link></li>
                <li><Link href="#" className="hover:text-primary">Redaksi</Link></li>
                <li><Link href="#" className="hover:text-primary">Karir</Link></li>
                <li><Link href="#" className="hover:text-primary">Kontak</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-headline font-bold mb-6 text-primary">Ikuti Kami</h4>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center cursor-pointer hover:bg-primary hover:text-white transition-all">
                  <FacebookIcon />
                </div>
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center cursor-pointer hover:bg-primary hover:text-white transition-all">
                  <TwitterIcon />
                </div>
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center cursor-pointer hover:bg-primary hover:text-white transition-all">
                  <InstagramIcon />
                </div>
              </div>
            </div>
          </div>
          <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
            <p>© 2024 Kabar Kilat. Hak Cipta Dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NewspaperIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M19 20H5C3.89543 20 3 19.1046 3 18V5C3 3.89543 3.89543 3 5 3H19C20.1046 3 21 3.89543 21 5V18C21 19.1046 20.1046 20 19 20Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M7 7H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M7 11H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M7 15H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function FacebookIcon() {
  return <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>;
}

function TwitterIcon() {
  return <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>;
}

function InstagramIcon() {
  return <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.332 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.332-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.608-1.308 1.266-.058 1.646-.07 4.85-.07m0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.058-1.281.072-1.689.072-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.281-.058-1.689-.072-4.948-.072zM12 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.209-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.441 1.441 1.441c.795 0 1.439-.645 1.439-1.441s-.644-1.44-1.439-1.44z"/></svg>;
}
