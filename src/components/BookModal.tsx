import { BookOpen, Download, Star, X, Info } from 'lucide-react';
import React from 'react';
import { Book } from '../data';

interface BookModalProps {
  book: Book | null;
  isOpen: boolean;
  onClose: () => void;
}

/** Extracts the file ID from any Google Drive share URL and returns
 *  safe viewer + direct-download URLs. */
function getDriveUrls(driveUrl: string) {
  const match = driveUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  const fileId = match ? match[1] : null;
  if (!fileId) return { viewUrl: driveUrl, downloadUrl: driveUrl };
  return {
    viewUrl: `https://drive.google.com/file/d/${fileId}/view`,
    downloadUrl: `https://drive.google.com/uc?export=download&id=${fileId}`,
  };
}

export function BookModal({ book, isOpen, onClose }: BookModalProps) {
  if (!isOpen || !book) return null;

  const driveUrls = book.driveUrl ? getDriveUrls(book.driveUrl) : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 pb-20 sm:pb-6">
      <div
        className="absolute inset-0 bg-neutral-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row transform transition-all max-h-[90vh]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/50 hover:bg-white rounded-full text-neutral-500 hover:text-neutral-900 backdrop-blur-md transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-full md:w-2/5 aspect-[3/4] md:aspect-auto md:h-full bg-neutral-100 shrink-0">
          <img
            src={book.imageUrl}
            alt={book.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="p-6 md:p-10 flex flex-col flex-grow overflow-y-auto">
          <div className="inline-block px-3 py-1 bg-neutral-100 text-neutral-600 rounded-lg text-xs font-bold tracking-wider uppercase mb-4 w-fit">
            {book.category}
          </div>

          <h2 className="text-2xl md:text-3xl font-serif font-bold text-neutral-900 text-balance mb-2">
            {book.title}
          </h2>
          <p className="text-lg text-neutral-500 font-medium mb-6">
            By {book.author}
          </p>

          <div className="flex flex-wrap gap-4 mb-8 pb-8 border-b border-neutral-100">
            <div className="flex flex-col">
              <span className="text-xs text-neutral-400 uppercase tracking-wider font-semibold mb-1">Rating</span>
              <span className="flex items-center gap-1 font-semibold text-neutral-900">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" /> {book.rating} / 5.0
              </span>
            </div>
            <div className="w-px h-10 bg-neutral-100 hidden sm:block"></div>
            <div className="flex flex-col">
              <span className="text-xs text-neutral-400 uppercase tracking-wider font-semibold mb-1">Pages</span>
              <span className="flex items-center gap-1 font-semibold text-neutral-900">
                <BookOpen className="w-4 h-4 text-neutral-400" /> {book.pages}
              </span>
            </div>
            <div className="w-px h-10 bg-neutral-100 hidden sm:block"></div>
            <div className="flex flex-col">
              <span className="text-xs text-neutral-400 uppercase tracking-wider font-semibold mb-1">File Size</span>
              <span className="flex items-center gap-1 font-semibold text-neutral-900">
                <Download className="w-4 h-4 text-neutral-400" /> {book.downloadSize}
              </span>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-sm uppercase tracking-wider font-bold text-neutral-900 mb-3 flex items-center gap-2">
              <Info className="w-4 h-4" /> About this book
            </h3>
            <p className="text-neutral-600 leading-relaxed">
              {book.description}
            </p>
          </div>

          <div className="mt-auto flex flex-col sm:flex-row gap-3 pt-4">
            {driveUrls ? (
              <>
                <a
                  href={driveUrls.viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-neutral-900 hover:bg-neutral-800 text-white font-medium py-3.5 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <BookOpen className="w-5 h-5" /> Read Online
                </a>
                <a
                  href={driveUrls.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-white hover:bg-neutral-50 text-neutral-900 border border-neutral-200 font-medium py-3.5 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <Download className="w-5 h-5" /> Download PDF
                </a>
              </>
            ) : (
              <div className="flex-1 bg-neutral-100 text-neutral-400 font-medium py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 cursor-not-allowed select-none">
                <Download className="w-5 h-5" /> Coming soon
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
