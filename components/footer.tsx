'use client';

import Link from 'next/link';
import { Mail } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';

export function Footer() {
  const { language } = useLanguage();
  const english = language === 'en';

  return (
    <footer className="px-8 py-12">
      <div className="mx-auto max-w-[980px]">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#top" className="flex items-center gap-2.5" aria-label={english ? 'Frily home' : 'Frily 首页'}>
              <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mac_256-FNNvN2olCPGJD08E3HdiGWdgI0Pfb8.png" alt="" aria-hidden="true" className="size-9 rounded-xl object-cover" />
              <span className="font-semibold tracking-tight">Frily</span>
            </a>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{english ? '© Zhangshang Hulian (Beijing) Information Technology Co., Ltd.' : '© 掌上互联（北京）信息技术有限公司'}</p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">{english ? 'Legal' : '法律条款'}</h2>
            <nav aria-label={english ? 'Legal links' : '法律条款'} className="mt-4 flex flex-col items-start gap-3 text-sm text-muted-foreground">
              <Link href="/privacy" className="transition-colors hover:text-foreground">{english ? 'Privacy Policy' : '隐私政策'}</Link>
              <Link href="/terms" className="transition-colors hover:text-foreground">{english ? 'Terms of Service' : '服务条款'}</Link>
            </nav>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">{english ? 'Resources' : '资源'}</h2>
            <nav aria-label={english ? 'Resources' : '资源'} className="mt-4 flex flex-col items-start gap-3 text-sm text-muted-foreground">
              <a href="#faq" className="transition-colors hover:text-foreground">{english ? 'FAQ' : '常见问题'}</a>
              <a href="#how-it-works" className="transition-colors hover:text-foreground">{english ? 'User Guide' : '使用指南'}</a>
              <Link href="/blog" className="transition-colors hover:text-foreground">{english ? 'Blog' : '官方博客'}</Link>
            </nav>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">{english ? 'Contact Us' : '联系我们'}</h2>
            <a href="mailto:hello@frily.work" className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
              <Mail aria-hidden="true" className="size-4" />
              hello@frily.work
            </a>
          </div>
        </div>
        <p className="mt-8 border-t border-foreground/10 pt-6 text-center text-xs leading-relaxed text-muted-foreground">
          {english ? 'Frily is your Mac AI assistant. Everything runs locally to protect your privacy.' : 'Frily 是您的 Mac 智能助手。所有功能均在本地运行，保护您的隐私。'}
        </p>
      </div>
    </footer>
  );
}
