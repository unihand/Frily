'use client';

import { useState } from 'react';
import { ArrowUpRight, Menu, Sparkles, X } from 'lucide-react';

const links = [
  { href: '#features', label: '功能特性' },
  { href: '#how-it-works', label: '使用方式' },
  { href: '#pricing', label: '价格' },
  { href: '#faq', label: '常见问题' },
];

const downloadUrl = 'https://apps.apple.com/cn/app/frily/id6779304997';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-foreground/10 bg-background/90 backdrop-blur-xl">
      <nav aria-label="主导航" className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Frily 首页">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Sparkles aria-hidden="true" className="size-5" />
          </span>
          <span className="text-lg font-semibold tracking-tight">Frily</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <div aria-label="语言" className="flex items-center gap-1 text-sm">
            <span aria-current="true" className="font-semibold text-foreground">中文</span>
            <span aria-hidden="true" className="text-muted-foreground">/</span>
            <span className="text-muted-foreground">EN</span>
          </div>
          <a href={downloadUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            下载 macOS 版
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>

        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-full border border-foreground/10 md:hidden"
          aria-label={menuOpen ? '关闭导航菜单' : '打开导航菜单'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-foreground/10 bg-background px-5 py-4 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground">
                {link.label}
              </a>
            ))}
            <a href={downloadUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground">
              下载 macOS 版
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
