import { Book } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="w-full border-t border-neutral-200/60 pt-16 pb-8 relative z-10 mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#1A1A1A] rounded-xl flex items-center justify-center shadow-md">
                <Book className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-lg leading-none tracking-tight text-[#1A1A1A]">Sachman Institute</span>
                <span className="font-sans text-[9px] uppercase tracking-[0.15em] text-neutral-500 font-semibold mt-1.5 leading-none">Free Library</span>
              </div>
            </div>
            <p className="font-sans text-neutral-500 text-sm leading-relaxed max-w-sm">
              A curated, free collection of preparation materials for IELTS, PTE, and Spoken English. No paywalls, no sign-ups — just open resources to help you succeed.
            </p>
          </div>
          
          <div>
            <h4 className="font-sans text-xs uppercase tracking-[0.15em] text-[#1A1A1A] font-bold mb-6">Platform</h4>
            <ul className="flex flex-col gap-4">
              <li><Link to="/" className="font-sans text-sm text-neutral-500 hover:text-[#1A1A1A] transition-colors">Home</Link></li>
              <li><Link to="/library" className="font-sans text-sm text-neutral-500 hover:text-[#1A1A1A] transition-colors">The Library</Link></li>
              <li><Link to="/admin" className="font-sans text-sm text-neutral-500 hover:text-[#1A1A1A] transition-colors">Upload (Admin)</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs uppercase tracking-[0.15em] text-[#1A1A1A] font-bold mb-6">Collections</h4>
            <ul className="flex flex-col gap-4">
              <li><Link to="/library?filter=IELTS" className="font-sans text-sm text-neutral-500 hover:text-[#1A1A1A] transition-colors">IELTS Preparation</Link></li>
              <li><Link to="/library?filter=PTE" className="font-sans text-sm text-neutral-500 hover:text-[#1A1A1A] transition-colors">PTE Academic</Link></li>
              <li><Link to="/library?filter=Spoken%20English" className="font-sans text-sm text-neutral-500 hover:text-[#1A1A1A] transition-colors">Spoken English</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-neutral-200/50 gap-4">
          <p className="font-sans text-xs text-neutral-400">
            © {new Date().getFullYear()} Sachman Institute. Free forever.
          </p>
          <div className="flex gap-6">
            <a href="#" className="font-sans text-xs text-neutral-400 hover:text-[#1A1A1A] transition-colors relative after:absolute after:bottom-0 after:left-0 after:bg-neutral-300 after:h-px after:w-full hover:after:bg-[#1A1A1A] after:transition-colors pb-0.5">Privacy Policy</a>
            <a href="#" className="font-sans text-xs text-neutral-400 hover:text-[#1A1A1A] transition-colors relative after:absolute after:bottom-0 after:left-0 after:bg-neutral-300 after:h-px after:w-full hover:after:bg-[#1A1A1A] after:transition-colors pb-0.5">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
