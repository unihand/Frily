'use client';

import { GitCommitHorizontal, ScanText, Share2 } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';

export function FeaturesSection() {
  const { language } = useLanguage();
  const english = language === 'en';
  const features = english
    ? [
        { icon: GitCommitHorizontal, title: 'Expand Git commits', description: 'Frily reads your local repository and turns quick commit messages into polished development updates.', detail: 'From commit message to story ready to share' },
        { icon: ScanText, title: 'Screenshot OCR', description: 'Capture a post you like. Apple Vision recognizes Chinese and English text on your Mac and sends it to your copy workspace.', detail: 'macOS Vision · On-device recognition' },
        { icon: Share2, title: 'Copy for every platform', description: 'Generate once and adapt the tone and format for Bluesky, Jike, RED, and more.', detail: 'One idea · Three ways to say it' },
      ]
    : [
        { icon: GitCommitHorizontal, title: 'Git 提交自动扩写', description: '写完代码顺手 commit 了一句，Frily 读取本地仓库，自动扩写成开发日志。', detail: '从 commit message 到可发布的开发故事' },
        { icon: ScanText, title: '截图 OCR 识别', description: '刷到好帖截个图，本地 Vision 框架识别中英文文字，直接进文案箱。', detail: 'macOS Vision · 本地识别' },
        { icon: Share2, title: '多平台文案适配', description: '一次生成，自动适配 Bluesky、即刻、小红书等平台的语气与格式。', detail: '一个灵感 · 三种表达' },
      ];

  return (
    <section id="features" className="px-8 py-24">
      <div className="mx-auto max-w-[980px]">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">{english ? 'Less switching, more creating' : '少一点切换，多一点创作'}</p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{english ? 'You know you should post. You just don’t have time.' : '你知道该发帖，但你就是没时间发。'}</h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="group rounded-2xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-lg hover:shadow-foreground/5 sm:p-7">
                <div className="flex size-11 items-center justify-center rounded-xl bg-muted text-foreground transition-colors group-hover:bg-foreground group-hover:text-background">
                  <Icon aria-hidden="true" className="size-5" />
                </div>
                <h3 className="mt-6 text-lg font-semibold tracking-tight">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                <p className="mt-6 border-t border-foreground/10 pt-4 text-xs font-medium text-muted-foreground">{feature.detail}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
