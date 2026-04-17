import { Book, Plus, Search } from 'lucide-react';
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { books, bookCategories, Book as BookType } from '../data';
import { BookModal } from '../components/BookModal';
import { Footer } from '../components/Footer';

export function Library() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState<BookType | null>(null);

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory;
      const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            authorMatches(book.author, searchQuery);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  function authorMatches(author: string, query: string) {
      if (!query) return true;
      return author.toLowerCase().includes(query.toLowerCase());
  }

  return (
    <div className="min-h-screen relative font-sans bg-[#FAF9F6] selection:bg-[#1A1A1A] selection:text-white">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-warm-glow" />
      <div className="absolute inset-0 z-0 pointer-events-none bg-dot-pattern" />

      {/* Navigation */}
      <nav className="relative z-40 bg-transparent pt-6 pb-4 px-6 md:px-12 flex items-center justify-between border-b border-transparent">
        <div className="flex items-center gap-3">
          <Link to="/" className="w-10 h-10 bg-[#1A1A1A] rounded-xl flex items-center justify-center shadow-md">
            <Book className="w-5 h-5 text-white" />
          </Link>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-lg leading-none tracking-tight text-[#1A1A1A]">Sachman Institute</span>
            <span className="text-[9px] font-sans uppercase tracking-[0.15em] text-neutral-500 font-semibold mt-1.5 leading-none">Free Library</span>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-1 bg-transparent p-1">
          <Link to="/" className="px-5 py-2 rounded-full text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors">Home</Link>
          <button className="px-5 py-2 rounded-full bg-[#EBE7DF] shadow-sm text-sm font-semibold text-neutral-900 transition-colors">Library</button>
          <button onClick={() => setSelectedCategory('IELTS')} className="px-5 py-2 text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors">IELTS</button>
          <button onClick={() => setSelectedCategory('PTE')} className="px-5 py-2 text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors">PTE</button>
          <button onClick={() => setSelectedCategory('Spoken English')} className="px-5 py-2 text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors">Spoken English</button>
        </div>

        <button className="hidden md:flex items-center gap-2 bg-[#1A1A1A] hover:bg-black text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-md">
          <div className="w-4 flex flex-col gap-1 items-center justify-center">
            <div className="w-full h-px bg-white"></div>
            <div className="w-full h-px bg-white"></div>
            <div className="w-full h-px bg-white"></div>
          </div>
          Browse
        </button>
        
        <button className="md:hidden p-2 text-neutral-900">
          <div className="w-6 h-0.5 bg-current mb-1.5"></div>
          <div className="w-4 h-0.5 bg-current"></div>
        </button>
      </nav>

      <main className="max-w-7xl mx-auto px-6 md:px-12 pt-12 md:pt-16 pb-24 relative z-10">
        <header className="mb-8">
          <h3 className="text-[11px] font-sans uppercase tracking-[0.2em] text-neutral-500 font-bold mb-4">The Library</h3>
          <h1 className="font-serif text-5xl md:text-[64px] text-[#1A1A1A] font-medium tracking-tight mb-2">Browse every shelf.</h1>
          <p className="font-sans text-neutral-600 font-medium">{books.length} books in total.</p>
        </header>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 mt-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto hide-scrollbar">
              {bookCategories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                    selectedCategory === cat 
                      ? 'bg-[#1A1A1A] text-white shadow-sm' 
                      : 'bg-[#F2EFEA] text-neutral-600 hover:bg-[#EBE7DF] hover:text-neutral-900 border border-transparent'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              {/* Search Bar matching screenshot */}
              <div className="relative w-full md:w-80 shrink-0">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                <input 
                  type="text" 
                  placeholder="Search title, author..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 bg-[#F8F6F2] border border-transparent rounded-full text-sm font-medium focus:outline-none focus:ring-2 focus:ring-neutral-900/10 focus:bg-white transition-all text-neutral-700"
                />
              </div>

              {/* Add Book Button linking to Admin Dashboard */}
              <Link to="/admin" className="shrink-0 flex items-center gap-2 bg-white hover:bg-neutral-50 border border-neutral-200 text-neutral-900 px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm">
                 <Plus className="w-4 h-4 text-neutral-600" /> Add book
              </Link>
            </div>
        </div>

        {/* Thick divider based on screenshot */}
        <hr className="border-t border-neutral-200 mb-10" />

        {/* Books Grid */}
        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredBooks.map(book => {
              // Map categories to specific gradient arrays for the covers (matching the screenshot styling)
              let bgStyle = "bg-gradient-to-tr from-[#153450] to-[#245482]"; // Default Blue for IELTS
              if (book.category === 'PTE') {
                bgStyle = "bg-gradient-to-tr from-[#3a1d47] to-[#5a2e6e]";
              } else if (book.category === 'Spoken English') {
                bgStyle = "bg-gradient-to-tr from-[#69421c] to-[#9c662f]";
              }

              return (
                <div 
                  key={book.id} 
                  onClick={() => setSelectedBook(book)}
                  className={`group rounded-xl p-6 flex flex-col justify-between aspect-[3/4] relative overflow-hidden cursor-pointer text-white shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all duration-300 ${bgStyle}`}
                >
                  {/* Subtle diagonal stripes overlay to mimic the book cover texture */}
                  <div 
                    className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                    style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 2px, white 2px, white 4px)' }} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-black/30 pointer-events-none" />

                  <span className="text-[10px] font-sans uppercase font-bold tracking-[0.15em] z-10 w-fit drop-shadow-sm">{book.category}</span>
                  
                  <div className="z-10 mt-auto drop-shadow-sm">
                    <h4 className="font-serif text-2xl leading-[1.2] mb-3 group-hover:text-white/90 transition-colors">{book.title}</h4>
                    <p className="font-sans text-xs font-semibold text-white/80 line-clamp-1">{book.author}</p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-24 text-center">
            <h3 className="font-serif text-2xl font-bold mb-2">No books found</h3>
            <p className="font-sans text-neutral-500">Try adjusting your search or category filter.</p>
          </div>
        )}
      </main>

      <Footer />

      <BookModal 
        book={selectedBook} 
        isOpen={!!selectedBook} 
        onClose={() => setSelectedBook(null)} 
      />
      
    </div>
  );
}
