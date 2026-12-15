'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [language, setLanguage] = useState<'CN' | 'EN'>('CN');

  return (
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/80 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mac_256-TNn5iYjyD49fy0XjWce9e5HyHBL8lT.png"
                alt="Frily Logo"
                className="w-8 h-8"
            />
            <span className="text-lg font-semibold text-foreground">Frily</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 bg-muted rounded-full p-1">
              <button
                  onClick={() => setLanguage('CN')}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                      language === 'CN'
                          ? 'bg-foreground text-primary-foreground'
                          : 'text-muted-foreground hover:text-foreground'
                  }`}
              >
                中文
              </button>
              <button
                  onClick={() => setLanguage('EN')}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                      language === 'EN'
                          ? 'bg-foreground text-primary-foreground'
                          : 'text-muted-foreground hover:text-foreground'
                  }`}
              >
                EN
              </button>
            </div>

            <a
                href="https://apps.apple.com/cn/app/frily/id6779304997"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2 bg-foreground text-primary-foreground rounded-lg font-medium hover:bg-foreground/90 transition-colors text-sm"
            >
              {language === 'CN' ? '免费下载' : 'Download Now'}
            </a>
          </div>
        </div>
      </nav>
  );
}
