import { BookOpen, Download, Star } from 'lucide-react';
import React from 'react';
import { Book } from '../data';

interface BookCardProps {
  book: Book;
  onClick: (book: Book) => void;
}

export function BookCard({ book, onClick }: BookCardProps) {
  return (
    <div 
      className="bg-white rounded-2xl overflow-hidden card-hover cursor-pointer border border-neutral-100 flex flex-col h-full"
      onClick={() => onClick(book)}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100">
        <img 
          src={book.imageUrl} 
          alt={book.title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-sm">
          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          {book.rating}
        </div>
        <div className="absolute bottom-3 left-3 bg-neutral-900/80 backdrop-blur-sm text-white px-2.5 py-1 rounded-md text-[10px] uppercase font-bold tracking-wider">
          {book.category}
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-serif text-lg font-bold leading-tight mb-1 line-clamp-2 text-neutral-900">
          {book.title}
        </h3>
        <p className="text-sm text-neutral-500 mb-3 font-medium">
          {book.author}
        </p>
        
        <div className="mt-auto flex items-center justify-between text-xs text-neutral-400 font-medium">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5" /> {book.pages}p</span>
            <span className="flex items-center gap-1.5"><Download className="w-3.5 h-3.5" /> {book.downloadSize}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
