'use client';

import { Clipboard, Cpu, Copy } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';

export function HowItWorks() {
  const { language } = useLanguage();
  const english = language === 'en';
  const steps = english
    ? [
        { number: '01', icon: Clipboard, title: 'Capture an idea', description: 'Paste code, read a Git commit, or take a screenshot.' },
        { number: '02', icon: Cpu, title: 'Generate locally', description: 'The Gemma model runs on your Mac, with no API fees.' },
        { number: '03', icon: Copy, title: 'Copy and publish', description: 'Copy content for three platforms, paste it into each app, and post.' },
      ]
    : [
        { number: '01', icon: Clipboard, title: '捕获灵感', description: '粘贴代码、读取 Git，或直接截屏。' },
        { number: '02', icon: Cpu, title: '本地生成', description: 'Gemma 模型在 Mac 上推理，零 API 费用。' },
        { number: '03', icon: Copy, title: '复制发布', description: '一键复制三平台文案，粘贴到对应 App 即发。' },
      ];

  return (
    <section id="how-it-works" className="px-8 py-24">
      <div className="mx-auto max-w-[980px]">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">{english ? 'Simple by design' : '简单到刚刚好'}</p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{english ? 'From idea to post in 30 seconds.' : '三步，30 秒出稿。'}</h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <article key={step.number} className="relative rounded-2xl border border-border bg-card p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-4xl font-medium tracking-tight text-primary/80">{step.number}</span>
                  <Icon aria-hidden="true" className="size-5 text-muted-foreground" />
                </div>
                <h3 className="mt-8 text-xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
