import { BookOpen, Search, Sparkles, ArrowRight, Book, Library, Settings2, Globe } from 'lucide-react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { books, Book as BookType } from '../data';
import { BookModal } from '../components/BookModal';
import { Footer } from '../components/Footer';

export default function Home() {
  const [selectedBook, setSelectedBook] = useState<BookType | null>(null);

  const countries = [
    { name: 'Canada', image: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&q=80&w=600' },
    { name: 'Australia', image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&q=80&w=600' },
    { name: 'United Kingdom', image: 'https://images.unsplash.com/photo-1513635269975-59693e0cd845?auto=format&fit=crop&q=80&w=600' },
    { name: 'New Zealand', image: null }, // Blank in screenshot
    { name: 'Germany', image: 'https://images.unsplash.com/photo-1517400508447-f8dd518b86db?auto=format&fit=crop&q=80&w=600' },
    { name: 'Ireland', image: null }, // Blank in screenshot
    { name: 'United States', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&q=80&w=600' },
    { name: 'Singapore', image: null } // Blank in screenshot
  ];

  return (
    <div className="min-h-screen relative font-sans selection:bg-[#1A1A1A] selection:text-white">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-warm-glow" />
      <div className="absolute inset-0 z-0 pointer-events-none bg-dot-pattern" />

      {/* Navigation */}
      <nav className="relative z-40 bg-transparent pt-6 pb-4 px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#1A1A1A] rounded-xl flex items-center justify-center shadow-md">
            <Book className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-lg leading-none tracking-tight text-[#1A1A1A]">Sachman Institute</span>
            <span className="text-[9px] font-sans uppercase tracking-[0.15em] text-neutral-500 font-semibold mt-1.5 leading-none">Free Library</span>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-1 bg-[#F4F2EE]/50 backdrop-blur-sm p-1 rounded-full">
          <Link to="/" className="px-5 py-2 rounded-full bg-[#EBE7DF] shadow-sm text-sm font-semibold text-neutral-900 transition-colors">Home</Link>
          <Link to="/library" className="px-5 py-2 text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors">Library</Link>
          <Link to="/library?filter=IELTS" className="px-5 py-2 text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors">IELTS</Link>
          <Link to="/library?filter=PTE" className="px-5 py-2 text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors">PTE</Link>
          <Link to="/library?filter=Spoken English" className="px-5 py-2 text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors">Spoken English</Link>
        </div>

        <Link to="/admin" className="hidden md:flex items-center gap-2 bg-[#1A1A1A] hover:bg-black text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all">
          <Settings2 className="w-4 h-4" /> Admin
        </Link>
        
        <button className="md:hidden p-2 text-neutral-900">
          <div className="w-6 h-0.5 bg-current mb-1.5"></div>
          <div className="w-4 h-0.5 bg-current"></div>
        </button>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 pt-12 md:pt-24 pb-24 relative z-10">
        
        {/* Hero Section */}
        <header className="mb-32 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center relative">
          {/* Background gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#FAF9F6]/50 via-transparent to-[#EBE7DF]/30 rounded-3xl -z-10 opacity-60" />
          
          <div className="lg:col-span-7 xl:col-span-6 max-w-[640px] relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#EBE7DF]/80 to-[#F4F2EE]/60 border border-[#EBE7DF] text-xs font-semibold text-neutral-600 tracking-wide mb-8 shadow-sm backdrop-blur-sm animate-fade-in">
              <Sparkles className="w-3.5 h-3.5 text-[#B69B74] animate-pulse" />
              A free, curated library — always.
            </div>
            
            <h1 className="font-serif text-5xl md:text-7xl xl:text-[84px] font-medium tracking-tight mb-8 text-[#1A1A1A] leading-[1.05] animate-slide-up">
              Your shelf for<br/>
              <span className="italic bg-gradient-to-r from-[#B69B74] via-[#8B7355] to-[#B69B74] bg-clip-text text-transparent">IELTS, PTE</span> &<br/>
              Spoken English.
            </h1>
            
            <p className="font-sans text-lg md:text-xl text-neutral-600 font-medium leading-relaxed max-w-xl mb-10 animate-fade-in-delayed">
              Hand-picked books, preparation guides and speaking essentials — 
              all in one quiet place. No paywalls. No sign-ups. Just read, 
              download, grow.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mb-16 animate-slide-up-delayed">
              <Link to="/library" className="w-full sm:w-auto bg-gradient-to-r from-[#1A1A1A] to-[#2A2A2A] hover:from-[#2A2A2A] hover:to-[#1A1A1A] text-white px-8 py-4 rounded-full text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-black/20 transform hover:scale-105">
                Explore the Library <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
              <Link to="/library?filter=IELTS" className="w-full sm:w-auto bg-transparent hover:bg-gradient-to-r hover:from-white hover:to-[#F4F2EE] text-neutral-900 border border-neutral-200 hover:border-neutral-300 px-8 py-4 rounded-full text-sm font-semibold transition-all duration-300 flex items-center justify-center shadow-sm hover:shadow-md transform hover:scale-105">
                Start with IELTS
              </Link>
            </div>

            {/* Stats Row */}
            <div className="flex items-center gap-6 md:gap-12 animate-fade-in-delayed-2">
              <div className="text-center">
                <div className="font-serif text-3xl md:text-4xl text-[#1A1A1A] leading-none mb-1">3</div>
                <div className="text-[10px] font-sans uppercase tracking-[0.1em] text-neutral-500 font-bold">Skill Tracks</div>
              </div>
              <div className="w-px h-10 bg-gradient-to-b from-neutral-200 to-transparent"></div>
              <div className="text-center">
                <div className="font-serif text-3xl md:text-4xl text-[#1A1A1A] leading-none mb-1">100<span className="text-2xl">%</span></div>
                <div className="text-[10px] font-sans uppercase tracking-[0.1em] text-neutral-500 font-bold">Free Forever</div>
              </div>
              <div className="w-px h-10 bg-gradient-to-b from-neutral-200 to-transparent"></div>
              <div className="text-center">
                <div className="font-serif text-3xl md:text-4xl text-[#1A1A1A] leading-none mb-1">PDF</div>
                <div className="text-[10px] font-sans uppercase tracking-[0.1em] text-neutral-500 font-bold">Read or Download</div>
              </div>
            </div>
          </div>
          
          {/* Elegant decorative panel — no image */}
          <div className="hidden lg:block lg:col-span-5 xl:col-span-6 relative animate-float">

            {/* Ambient background glows */}
            <div className="absolute -top-16 -right-12 w-80 h-80 bg-gradient-to-br from-[#B69B74]/25 to-[#D4AF37]/8 rounded-full filter blur-[100px] pointer-events-none z-0 animate-pulse-slow" />
            <div className="absolute -bottom-20 -left-16 w-72 h-72 bg-gradient-to-tl from-[#1C4669]/18 to-[#2E5C8A]/5 rounded-full filter blur-[100px] pointer-events-none z-0 animate-pulse-slow-delayed" />

            {/* Main decorative card */}
            <div className="relative z-10 transform translate-x-4 aspect-[4/5] xl:aspect-square rounded-[32px] bg-gradient-to-br from-[#F4F2EE] via-[#EBE7DF] to-[#E0D8CC] border border-[#D8D0C4]/60 shadow-2xl shadow-[#1A1A1A]/10 overflow-hidden flex flex-col items-center justify-center p-10 hover:shadow-3xl hover:scale-[1.01] transition-all duration-500">

              {/* Fine rule top */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#B69B74]/50 to-transparent" />

              {/* Corner ornament — top left */}
              <div className="absolute top-8 left-8 flex flex-col gap-1 opacity-40">
                <div className="w-10 h-px bg-[#1A1A1A]" />
                <div className="w-4 h-px bg-[#1A1A1A]" />
              </div>
              {/* Corner ornament — top right */}
              <div className="absolute top-8 right-8 flex flex-col items-end gap-1 opacity-40">
                <div className="w-10 h-px bg-[#1A1A1A]" />
                <div className="w-4 h-px bg-[#1A1A1A]" />
              </div>

              {/* Large decorative serif letter */}
              <div className="relative flex items-center justify-center mb-6">
                <span
                  className="font-serif select-none leading-none text-[#1A1A1A]/[0.06] pointer-events-none"
                  style={{ fontSize: 'clamp(160px, 22vw, 240px)', letterSpacing: '-0.06em' }}
                  aria-hidden="true"
                >
                  E
                </span>
                {/* Centred emblem over the letter */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-16 h-px bg-[#B69B74]/60" />
                    <span className="font-serif text-[11px] uppercase tracking-[0.35em] text-[#8B7355] font-semibold">
                      Sachman Institute
                    </span>
                    <div className="w-2 h-2 rounded-full bg-[#B69B74]/50" />
                    <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
                      Free Library
                    </span>
                    <div className="w-16 h-px bg-[#B69B74]/60" />
                  </div>
                </div>
              </div>

              {/* Floating quote card */}
              <div className="w-full bg-white/70 backdrop-blur-sm rounded-2xl px-6 py-5 border border-[#E8E0D4]/80 shadow-sm mb-4">
                <p className="font-serif text-base text-[#1A1A1A]/80 leading-relaxed italic text-center">
                  "The more that you read, the more things you will know."
                </p>
                <p className="font-sans text-[10px] uppercase tracking-[0.15em] text-neutral-400 font-bold text-center mt-3">
                  — Dr. Seuss
                </p>
              </div>

              {/* Mini stat pills */}
              <div className="flex items-center gap-3 w-full">
                <div className="flex-1 bg-[#1A1A1A]/[0.04] rounded-xl px-4 py-3 text-center border border-[#1A1A1A]/[0.06]">
                  <div className="font-serif text-2xl text-[#1A1A1A] leading-none">12+</div>
                  <div className="text-[9px] font-sans uppercase tracking-[0.12em] text-neutral-500 font-bold mt-1">Books</div>
                </div>
                <div className="flex-1 bg-[#1C4669]/[0.06] rounded-xl px-4 py-3 text-center border border-[#1C4669]/10">
                  <div className="font-serif text-2xl text-[#1C4669] leading-none">3</div>
                  <div className="text-[9px] font-sans uppercase tracking-[0.12em] text-[#1C4669]/70 font-bold mt-1">Tracks</div>
                </div>
                <div className="flex-1 bg-[#B69B74]/[0.08] rounded-xl px-4 py-3 text-center border border-[#B69B74]/20">
                  <div className="font-serif text-2xl text-[#8B7355] leading-none">∞</div>
                  <div className="text-[9px] font-sans uppercase tracking-[0.12em] text-[#8B7355]/80 font-bold mt-1">Free</div>
                </div>
              </div>

              {/* Fine rule bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#B69B74]/50 to-transparent" />
              {/* Corner ornament — bottom left */}
              <div className="absolute bottom-8 left-8 flex flex-col-reverse gap-1 opacity-40">
                <div className="w-10 h-px bg-[#1A1A1A]" />
                <div className="w-4 h-px bg-[#1A1A1A]" />
              </div>
              {/* Corner ornament — bottom right */}
              <div className="absolute bottom-8 right-8 flex flex-col-reverse items-end gap-1 opacity-40">
                <div className="w-10 h-px bg-[#1A1A1A]" />
                <div className="w-4 h-px bg-[#1A1A1A]" />
              </div>
            </div>

            {/* Small floating accent dots */}
            <div className="absolute top-6 right-6 w-2.5 h-2.5 bg-[#B69B74] rounded-full opacity-50 animate-bounce-slow" />
            <div className="absolute bottom-10 left-10 w-2 h-2 bg-[#1C4669] rounded-full opacity-35 animate-bounce-slow-delayed" />
            <div className="absolute top-1/2 right-2 w-1.5 h-1.5 bg-[#B69B74]/60 rounded-full animate-pulse-slow" />
          </div>
        </header>

        {/* Collections Section */}
        <section className="mb-32">
          <div className="mb-10">
            <h3 className="text-[11px] font-sans uppercase tracking-[0.15em] text-neutral-500 font-bold mb-4">Collections</h3>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] font-medium tracking-tight">Three shelves, one purpose.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* IELTS Card */}
            <div className="bg-[#1C4669] rounded-[24px] p-8 flex flex-col justify-between aspect-square md:aspect-[3/4] relative overflow-hidden group cursor-pointer text-white shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-50" />
              <div className="flex justify-between items-start z-10 w-full">
                <span className="text-[10px] uppercase tracking-[0.15em] font-bold text-white/80 mt-1">Band-Boosting Books</span>
                <div className="w-9 h-9 shrink-0 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-colors duration-300">
                  <ArrowRight className="w-4 h-4 text-white group-hover:text-[#1C4669] -rotate-45 transition-colors" />
                </div>
              </div>
              <div className="z-10">
                <h3 className="font-serif text-5xl mb-4 font-normal tracking-tight">IELTS</h3>
                <p className="font-sans text-[15px] text-white/90 leading-relaxed font-medium mb-8 max-w-[90%]">
                  Reading, writing, listening & speaking — everything from Cambridge to Barron's.
                </p>
                <div className="text-[11px] uppercase tracking-[0.15em] font-bold text-white/70">4 Books</div>
              </div>
            </div>

            {/* PTE Card */}
            <div className="bg-[#5C3265] rounded-[24px] p-8 flex flex-col justify-between aspect-square md:aspect-[3/4] relative overflow-hidden group cursor-pointer text-white shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-50" />
              <div className="flex justify-between items-start z-10 w-full">
                <span className="text-[10px] uppercase tracking-[0.15em] font-bold text-white/80 mt-1">Pearson Essentials</span>
                <div className="w-9 h-9 shrink-0 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-colors duration-300">
                  <ArrowRight className="w-4 h-4 text-white group-hover:text-[#5C3265] -rotate-45 transition-colors" />
                </div>
              </div>
              <div className="z-10">
                <h3 className="font-serif text-5xl mb-4 font-normal tracking-tight">PTE</h3>
                <p className="font-sans text-[15px] text-white/90 leading-relaxed font-medium mb-8 max-w-[90%]">
                  Scored practice tests, template books and question-type mastery.
                </p>
                <div className="text-[11px] uppercase tracking-[0.15em] font-bold text-white/70">4 Books</div>
              </div>
            </div>

            {/* Spoken English Card */}
            <div className="bg-[#8B5E34] rounded-[24px] p-8 flex flex-col justify-between aspect-square md:aspect-[3/4] relative overflow-hidden group cursor-pointer text-white shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-50" />
              <div className="flex justify-between items-start z-10 w-full">
                <span className="text-[10px] uppercase tracking-[0.15em] font-bold text-white/80 mt-1">Fluent, Every Day</span>
                <div className="w-9 h-9 shrink-0 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-colors duration-300">
                  <ArrowRight className="w-4 h-4 text-white group-hover:text-[#8B5E34] -rotate-45 transition-colors" />
                </div>
              </div>
              <div className="z-10">
                <h3 className="font-serif text-[42px] leading-none mb-5 font-normal tracking-tight">Spoken English</h3>
                <p className="font-sans text-[15px] text-white/90 leading-relaxed font-medium mb-8 max-w-[90%]">
                  Phrasebooks, pronunciation guides and confidence-building conversations.
                </p>
                <div className="text-[11px] uppercase tracking-[0.15em] font-bold text-white/70">4 Books</div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Section */}
        <section className="mb-32">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <h3 className="text-[11px] font-sans uppercase tracking-[0.15em] text-neutral-500 font-bold mb-4">Featured</h3>
              <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] font-medium tracking-tight">On the shelf right now.</h2>
            </div>
            <Link to="/library" className="text-sm font-medium hover:text-neutral-600 transition-colors flex items-center gap-1 group">
              See the whole library <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Featured Book 1 */}
            <div className="group cursor-pointer">
              <div className="bg-[#1D4468] rounded-2xl p-6 flex flex-col justify-between aspect-[3/4] relative overflow-hidden mb-5 text-white shadow-sm group-hover:scale-[1.02] transition-transform duration-300">
                {/* Diagonal stripes overlay using repeating-linear-gradient */}
                <div 
                  className="absolute inset-0 opacity-10" 
                  style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 2px, white 2px, white 4px)' }} 
                />
                <span className="text-[9px] uppercase font-bold tracking-[0.15em] z-10 w-fit">IELTS</span>
                <div className="z-10">
                  <h4 className="font-serif text-xl sm:text-2xl leading-tight mb-2">The Official Cambridge Guide to IELTS</h4>
                  <p className="font-sans text-[11px] font-medium text-white/80 line-clamp-1">Pauline Cullen, Amanda French, Vanessa...</p>
                </div>
              </div>
              <span className="inline-block px-3 py-1 bg-[#EFF4F8] text-[#1D4468] text-[10px] uppercase font-bold tracking-[0.1em] rounded-full mb-3">IELTS</span>
              <h4 className="font-serif text-lg leading-tight mb-1 text-[#1A1A1A] transition-colors group-hover:text-black">The Official Cambridge Guide to IELTS</h4>
              <p className="font-sans text-xs text-neutral-500 line-clamp-1">Pauline Cullen, Amanda French, Vanessa...</p>
            </div>

            {/* Featured Book 2 */}
            <div className="group cursor-pointer">
              <div className="bg-[#183957] rounded-2xl p-6 flex flex-col justify-between aspect-[3/4] relative overflow-hidden mb-5 text-white shadow-sm group-hover:scale-[1.02] transition-transform duration-300">
                <div 
                  className="absolute inset-0 opacity-10" 
                  style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 2px, white 2px, white 4px)' }} 
                />
                <span className="text-[9px] uppercase font-bold tracking-[0.15em] z-10 w-fit">IELTS</span>
                <div className="z-10">
                  <h4 className="font-serif text-xl sm:text-2xl leading-tight mb-2">Barron's IELTS Superpack</h4>
                  <p className="font-sans text-[11px] font-medium text-white/80 line-clamp-1">Dr. Lin Lougheed</p>
                </div>
              </div>
              <span className="inline-block px-3 py-1 bg-[#EFF4F8] text-[#1D4468] text-[10px] uppercase font-bold tracking-[0.1em] rounded-full mb-3">IELTS</span>
              <h4 className="font-serif text-lg leading-tight mb-1 text-[#1A1A1A] transition-colors group-hover:text-black">Barron's IELTS Superpack</h4>
              <p className="font-sans text-xs text-neutral-500 line-clamp-1">Dr. Lin Lougheed</p>
            </div>

            {/* Featured Book 3 */}
            <div className="group cursor-pointer">
              <div className="bg-[#592D66] rounded-2xl p-6 flex flex-col justify-between aspect-[3/4] relative overflow-hidden mb-5 text-white shadow-sm group-hover:scale-[1.02] transition-transform duration-300">
                <div 
                  className="absolute inset-0 opacity-10" 
                  style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 2px, white 2px, white 4px)' }} 
                />
                <span className="text-[9px] uppercase font-bold tracking-[0.15em] z-10 w-fit">PTE</span>
                <div className="z-10">
                  <h4 className="font-serif text-xl sm:text-2xl leading-tight mb-2">The Official Guide to PTE Academic</h4>
                  <p className="font-sans text-[11px] font-medium text-white/80 line-clamp-1">Pearson Education</p>
                </div>
              </div>
              <span className="inline-block px-3 py-1 bg-[#F6EEF8] text-[#592D66] text-[10px] uppercase font-bold tracking-[0.1em] rounded-full mb-3">PTE</span>
              <h4 className="font-serif text-lg leading-tight mb-1 text-[#1A1A1A] transition-colors group-hover:text-black">The Official Guide to PTE Academic</h4>
              <p className="font-sans text-xs text-neutral-500 line-clamp-1">Pearson Education</p>
            </div>

            {/* Featured Book 4 */}
            <div className="group cursor-pointer">
              <div className="bg-[#8A5A2B] rounded-2xl p-6 flex flex-col justify-between aspect-[3/4] relative overflow-hidden mb-5 text-white shadow-sm group-hover:scale-[1.02] transition-transform duration-300">
                <div 
                  className="absolute inset-0 opacity-10" 
                  style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 2px, white 2px, white 4px)' }} 
                />
                <span className="text-[9px] uppercase font-bold tracking-[0.15em] z-10 w-fit">SPOKEN ENGLISH</span>
                <div className="z-10">
                  <h4 className="font-serif text-xl sm:text-2xl leading-tight mb-2">English Conversation Practice</h4>
                  <p className="font-sans text-[11px] font-medium text-white/80 line-clamp-1">Grant Taylor</p>
                </div>
              </div>
              <span className="inline-block px-3 py-1 bg-[#F9EFE6] text-[#8A5A2B] text-[10px] uppercase font-bold tracking-[0.1em] rounded-full mb-3">SPOKEN ENGLISH</span>
              <h4 className="font-serif text-lg leading-tight mb-1 text-[#1A1A1A] transition-colors group-hover:text-black">English Conversation Practice</h4>
              <p className="font-sans text-xs text-neutral-500 line-clamp-1">Grant Taylor</p>
            </div>
          </div>
        </section>

        {/* Our Overseas Network Section */}
     
      </main>

      <Footer />

      {/* Book Detail Modal */}
      <BookModal 
        book={selectedBook} 
        isOpen={!!selectedBook} 
        onClose={() => setSelectedBook(null)} 
      />
      
      {/* CSS for hide-scrollbar */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}
