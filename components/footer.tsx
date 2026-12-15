import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';

const capabilities = ['幻灯片引擎', '新闻简报', '文件操作', '网页总结', '定时提醒', '快捷指令', '模型管理'];

export function Footer() {
  return (
    <footer className="border-t border-foreground/10 bg-card px-5 py-10 lg:px-8">
      <div className="mx-auto max-w-7xl">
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
        <div id="more-capabilities" className="mt-8 border-t border-foreground/10 pt-6">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Frily 还能做这些：{capabilities.map((capability, index) => (
              <span key={capability}>
                {index > 0 && <span aria-hidden="true"> · </span>}
                {capability}
              </span>
            ))}
            {' '}
            <Link href="/blog" className="inline-flex items-center gap-1 font-medium text-primary hover:underline">
              了解更多 <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
