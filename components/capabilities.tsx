'use client';

import { Bell, FileText, Globe, Keyboard, Newspaper, Presentation } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';

export function CapabilitiesSection() {
  const { language } = useLanguage();
  const english = language === 'en';
  const capabilities = english
    ? [
        { icon: Presentation, label: 'Slide creation' },
        { icon: Newspaper, label: 'News briefings' },
        { icon: FileText, label: 'File actions' },
        { icon: Globe, label: 'Web summaries' },
        { icon: Bell, label: 'Scheduled reminders' },
        { icon: Keyboard, label: 'Shortcuts' },
      ]
    : [
        { icon: Presentation, label: '幻灯片引擎' },
        { icon: Newspaper, label: '新闻简报' },
        { icon: FileText, label: '文件操作' },
        { icon: Globe, label: '网页总结' },
        { icon: Bell, label: '定时提醒' },
        { icon: Keyboard, label: '快捷指令' },
      ];

  return (
    <section aria-labelledby="capabilities-title" className="px-8 py-16">
      <div className="mx-auto max-w-[980px]">
        <div className="mb-8">
          <h2 id="capabilities-title" className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
            {english ? 'More than posting: your local AI workspace' : '不止是发帖：本地 AI 工作台'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {english ? 'Every capability runs locally. Nothing is uploaded to the cloud.' : '所有能力均在本地运行，零云端上传。'}
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {capabilities.map(({ icon: Icon, label }) => (
            <li key={label} className="flex min-h-24 flex-col justify-between gap-4 rounded-xl border border-border bg-card p-4">
              <Icon aria-hidden="true" className="size-5 text-foreground" />
              <span className="text-sm font-medium text-foreground">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
