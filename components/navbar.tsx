'use client';

import { useState } from 'react';
import { ArrowUpRight, Menu, Sparkles, X } from 'lucide-react';
import { useLanguage, type Language } from '@/components/language-provider';

const links = {
  zh: [
    { href: '#features', label: '功能特性' },
    { href: '#how-it-works', label: '使用方式' },
    { href: '#pricing', label: '价格' },
    { href: '#faq', label: '常见问题' },
  ],
  en: [
    { href: '#features', label: 'Features' },
    { href: '#how-it-works', label: 'How it works' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#faq', label: 'FAQ' },
  ],
};

const downloadUrl = 'https://apps.apple.com/cn/app/frily/id6779304997';

function LanguageToggle({ language, setLanguage }: { language: Language; setLanguage: (language: Language) => void }) {
  return (
    <div role="group" aria-label={language === 'zh' ? '切换语言' : 'Choose language'} className="flex items-center text-sm">
      <button type="button" aria-pressed={language === 'zh'} onClick={() => setLanguage('zh')} className={`min-h-10 rounded-md px-2.5 font-medium transition-colors ${language === 'zh' ? 'font-semibold text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
        中文
      </button>
      <span aria-hidden="true" className="text-muted-foreground">/</span>
      <button type="button" aria-pressed={language === 'en'} onClick={() => setLanguage('en')} className={`min-h-10 rounded-md px-2.5 font-medium transition-colors ${language === 'en' ? 'font-semibold text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
        EN
      </button>
    </div>
  );
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const currentLinks = links[language];
  const downloadLabel = language === 'en' ? 'Download for macOS' : '下载 macOS 版';

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-xl">
      <nav aria-label={language === 'en' ? 'Main navigation' : '主导航'} className="mx-auto flex max-w-[980px] items-center justify-between px-8 py-4">
        <a href="#top" className="flex items-center gap-2.5" aria-label={language === 'en' ? 'Frily home' : 'Frily 首页'}>
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Sparkles aria-hidden="true" className="size-5" />
          </span>
          <span className="text-lg font-semibold tracking-tight">Frily</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {currentLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <LanguageToggle language={language} setLanguage={setLanguage} />
          <a href={downloadUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            {downloadLabel}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>

        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-full border border-foreground/10 md:hidden"
          aria-label={menuOpen ? (language === 'en' ? 'Close navigation menu' : '关闭导航菜单') : (language === 'en' ? 'Open navigation menu' : '打开导航菜单')}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-border bg-background px-8 py-4 md:hidden">
          <div className="mx-auto flex max-w-[980px] flex-col gap-1">
            <div className="flex justify-end px-3 pb-1"><LanguageToggle language={language} setLanguage={setLanguage} /></div>
            {currentLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground">
                {link.label}
              </a>
            ))}
            <a href={downloadUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground">
              {downloadLabel}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
