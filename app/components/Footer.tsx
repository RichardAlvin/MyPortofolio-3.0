import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#050914] border-t border-slate-800/80 text-slate-400 font-sans mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
        
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          
          {/* Brand & Tagline */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-white text-base tracking-tight">
                DevArchitect
              </span>
              <span className="text-slate-600">{"//"}</span>
              <span className="text-xs font-mono text-cyan-400 tracking-wider">
                Systemic Architecture
              </span>
            </div>
            <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
              &copy; {currentYear} Richard Alvin. Systemic Architecture & Precision Engineering.
            </p>
          </div>

          {/* Social / External Links */}
          <div className="flex items-center gap-6 text-xs font-mono">
            <a
              href="https://github.com/richardalvin"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-cyan-300 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/richard-alvin-pratama"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-cyan-300 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-cyan-300 transition-colors"
            >
              Twitter
            </a>
          </div>

        </div>

        {/* Bottom Utility Row */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-mono text-slate-500">
          
          {/* Internal Quick Links */}
          <div className="flex flex-wrap gap-4 sm:gap-6">
            <Link href="/" className="hover:text-slate-300 transition-colors">Home</Link>
            <Link href="/works" className="hover:text-slate-300 transition-colors">Works</Link>
            <Link href="/articles" className="hover:text-slate-300 transition-colors">Articles</Link>
            <Link href="/bookshelf" className="hover:text-slate-300 transition-colors">Bookshelf</Link>
            <Link href="/cv" className="hover:text-slate-300 transition-colors">CV</Link>
          </div>

          {/* System Health / Status Indicator */}
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] text-slate-400">All systems operational</span>
          </div>

        </div>

      </div>
    </footer>
  );
}