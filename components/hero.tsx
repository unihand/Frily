import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="pt-32 pb-16 px-6 bg-background">
      <div className="max-w-5xl mx-auto">
        <div className="space-y-8 text-center flex flex-col items-center">
          <div className="space-y-4">
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Frily - 本地 AI 助手 + 幻灯片引擎
            </h1>
            <p className="text-xl text-muted-foreground text-balance">
              对话 · 新闻简报 · 幻灯片 — 全部在本地运行
            </p>
          </div>

          <a
            href="https://apps.apple.com/cn/app/frily/id6779304997"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-primary-foreground rounded-xl font-semibold hover:bg-foreground/90 transition-colors shadow-sm"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5"
            >
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.3-3.14-2.53C4.25 17 2.94 12.46 4.7 9.12c.9-1.56 2.64-2.59 4.6-2.64 1.25-.05 2.42.75 3.25.75.85 0 2.18-1 3.6-.85 1.53.12 2.96.72 3.85 1.85-.45.28-2.14 1.25-2.09 3.75.05 2.85 2.11 3.81 2.16 3.81-.13.3-.87 1.3-2.87 1.58z" />
              <path d="M12 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
            </svg>
            免费下载
          </a>
        </div>
      </div>
    </section>
  );
}
