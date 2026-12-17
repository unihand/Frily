'use client';

import type { ReactNode } from 'react';
import { ArrowDown, ArrowRight, Check, Clipboard, Code2, Download, Image as ImageIcon, Sparkles } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';

const downloadUrl = 'https://apps.apple.com/cn/app/frily/id6779304997';

export function HeroSection() {
  const { language } = useLanguage();
  const english = language === 'en';
  const drafts = english
    ? [
        { platform: 'Bluesky', handle: '@frily.app', copy: 'Shipped a tiny thing today: a calmer way to turn commits into updates. Built locally, shared when I’m ready. #buildinpublic #indiedev' },
        { platform: 'Jike', handle: 'Frily Dev Notes', copy: 'I finally got Frily’s UI skeleton running today. Turning finished work into a post can really take just 30 seconds.' },
        { platform: 'RED', handle: 'Indie Dev Journal', copy: 'Day 28 of indie hacking | No more wondering what to post today. Frily turns commits into dev updates and drafts the copy for me. #indiedev #productivity' },
      ]
    : [
        { platform: 'Bluesky', handle: '@frily.app', copy: 'Shipped a tiny thing today: a calmer way to turn commits into updates. Built locally, shared when I’m ready. #buildinpublic #indiedev' },
        { platform: '即刻', handle: 'Frily 的开发日记', copy: '今天终于把 Frily 的 UI 骨架跑通了。把做完的事变成一条能发的动态，原来真的可以只花 30 秒。' },
        { platform: '小红书', handle: '独立开发日记', copy: '独立开发第 28 天｜终于不用为“今天发什么”发愁了。把 commit 变成开发日常，连文案都帮我起好啦 ✨ #独立开发 #效率工具' },
      ];

  return (
    <section id="top" className="overflow-hidden px-8 py-24">
      <div className="mx-auto max-w-[980px]">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-2 text-sm font-medium text-muted-foreground shadow-sm">
            <span className="size-2 rounded-full bg-primary" />
            {english ? 'Built for macOS' : '专为 macOS 打造'} <span aria-hidden="true">·</span> {english ? 'Local AI Powered' : '本地 AI 驱动'}
          </div>
          <h1 className="mt-7 text-balance text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
            {english ? 'Turn every spark of inspiration into multi-platform content.' : '把每一次灵感，变成全平台内容文案。'}
          </h1>
          <p className="mt-6 max-w-3xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {english ? 'Frily reads your screenshots, clipboard, and Git commits to generate multi-platform copy with local AI. Your data never leaves your Mac.' : 'Frily 读取你的截图、剪贴板和 Git 提交，用本地 AI 生成多平台文案。数据不离开你的 Mac。'}
          </p>
          <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <a href={downloadUrl} target="_blank" rel="noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto">
              <AppleMark />
              <Download aria-hidden="true" className="size-4" />
              {english ? 'Download macOS for Free' : '免费下载 macOS 版'}
            </a>
            <a href="#how-it-works" className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-foreground/5">
              {english ? 'See how it works' : '看看怎么用'}
              <ArrowDown aria-hidden="true" className="size-4" />
            </a>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">{english ? 'Free: 3 runs/day' : '免费版每天 3 次'} <span aria-hidden="true">·</span> {english ? 'Pro $29 one-time / $3.99/mo' : 'Pro $29 买断 / $3.99/月'}</p>
        </div>

        <div className="mx-auto mt-14 max-w-[980px] overflow-hidden rounded-2xl border border-border bg-card shadow-[0_24px_80px_-32px_rgba(17,17,17,0.16)] sm:mt-16">
          <div className="flex items-center justify-between border-b border-foreground/10 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-foreground/20" />
              <span className="size-2.5 rounded-full bg-foreground/20" />
              <span className="size-2.5 rounded-full bg-foreground/20" />
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <Sparkles aria-hidden="true" className="size-3.5 text-foreground" />
              {english ? 'Frily · Local Copy Workspace' : 'Frily · 本地文案工作区'}
            </div>
            <span className="hidden text-xs text-muted-foreground sm:block">{english ? 'Generated locally' : '本地生成'}</span>
          </div>

          <div className="grid gap-4 p-4 sm:p-6 lg:grid-cols-[0.82fr_2fr]">
            <div className="rounded-xl border border-foreground/10 bg-card p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-sm font-semibold">{english ? 'Input inspiration' : '输入灵感'}</h2>
                <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-foreground">{english ? 'Copy mode' : '文案模式'}</span>
              </div>
              <div className="mt-4 min-h-28 rounded-lg border border-foreground/10 bg-card p-3 text-sm leading-relaxed text-muted-foreground">
                {english ? 'Today I got Frily’s UI skeleton running' : '今天把 Frily 的 UI 骨架跑通了'}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <InputChip icon={<Clipboard aria-hidden="true" className="size-3.5" />} label={english ? 'Paste' : '粘贴'} />
                <InputChip icon={<Code2 aria-hidden="true" className="size-3.5" />} label="Git" />
                <InputChip icon={<ImageIcon aria-hidden="true" className="size-3.5" />} label={english ? 'Screenshot' : '截图'} />
              </div>
              <div className="mt-5 flex items-center gap-2 border-t border-foreground/10 pt-4 text-xs text-muted-foreground">
                <span className="flex size-5 items-center justify-center rounded-full bg-primary/10 text-foreground"><Check aria-hidden="true" className="size-3" /></span>
                {english ? 'Processed only on this Mac' : '内容仅在此 Mac 处理'}
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              {drafts.map((draft) => (
                <article key={draft.platform} className="flex flex-col rounded-xl border border-foreground/10 bg-card p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold">{draft.platform}</span>
                    <ArrowRight aria-hidden="true" className="size-3.5 text-muted-foreground" />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{draft.handle}</p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/80">{draft.copy}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-foreground/10 pt-3 text-xs text-muted-foreground">
                    <span>{english ? 'Generated' : '已生成'}</span>
                    <span className="font-medium text-foreground">{english ? 'Copy' : '复制文案'}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-5 text-center text-xs font-medium tracking-wide text-muted-foreground">v1.0.0 <span aria-hidden="true">·</span> macOS 15+ <span aria-hidden="true">·</span> Apple Silicon <span aria-hidden="true">·</span> {english ? 'Apple notarized' : '已通过 Apple 公证'}</p>
      </div>
    </section>
  );
}

function InputChip({ icon, label }: { icon: ReactNode; label: string }) {
  return <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted px-2.5 py-1.5 text-xs font-medium text-muted-foreground">{icon}{label}</span>;
}

function AppleMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current">
      <path d="M16.37 12.52c.02 2.2 1.94 2.93 1.96 2.94-.02.05-.31 1.08-1.02 2.14-.62.92-1.26 1.83-2.27 1.85-.99.02-1.31-.6-2.45-.6s-1.5.58-2.44.62c-.98.04-1.73-.99-2.35-1.9-1.27-1.84-2.24-5.2-.94-7.47.65-1.13 1.8-1.85 3.05-1.87.95-.02 1.84.66 2.42.66.58 0 1.67-.82 2.82-.7.48.02 1.83.19 2.7 1.45-.07.04-1.61.94-1.6 2.88ZM14.52 6.98c.51-.62.85-1.48.76-2.34-.73.03-1.61.49-2.14 1.11-.47.54-.88 1.42-.77 2.25.82.06 1.65-.42 2.15-1.02Z" />
    </svg>
  );
}
