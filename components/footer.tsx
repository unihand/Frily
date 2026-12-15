import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="px-8 py-12">
      <div className="mx-auto max-w-[980px]">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <a href="#top" className="flex items-center gap-2.5" aria-label="Frily 首页">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Sparkles aria-hidden="true" className="size-5" /></span>
            <span className="font-semibold tracking-tight">Frily</span>
            <span className="ml-2 text-xs text-muted-foreground">© 2026 Frily · 原生 macOS 构建</span>
          </a>
          <nav aria-label="页脚导航" className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <a href="mailto:hello@frily.work" className="transition-colors hover:text-foreground">支持邮箱</a>
            <Link href="/blog" className="transition-colors hover:text-foreground">更新日志</Link>
            <Link href="/privacy" className="transition-colors hover:text-foreground">隐私政策</Link>
            <span aria-label="语言：中文">EN / 中文</span>
          </nav>
        </div>
      </div>
    </footer>
  );
}
