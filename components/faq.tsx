'use client';

import { ChevronDown } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';

export function FaqSection() {
  const { language } = useLanguage();
  const english = language === 'en';
  const questions = english
    ? [
        { question: 'Does my data ever get uploaded?', answer: 'No. Screenshot OCR uses Apple’s native Vision framework, and text generation uses the local Gemma model. Nothing is sent to a server.' },
        { question: 'Which platforms are supported?', answer: 'Bluesky, Jike, and RED are currently supported.' },
        { question: 'How is Frily different from Postiz?', answer: 'Postiz is a cloud scheduling tool (from $29/month). Frily generates content locally ($29 one-time). One helps you publish; the other helps you write.' },
        { question: 'What if I get a new Mac?', answer: 'Your activation code is linked to your Creem account. Enter the same code again on your new Mac.' },
      ]
    : [
        { question: '数据真的不上传吗？', answer: '真的。截图 OCR 用 macOS 原生 Vision 框架，文本生成用本地 Gemma 模型。不发送任何内容到服务器。' },
        { question: '支持哪些平台？', answer: '当前支持 Bluesky、即刻、小红书。' },
        { question: '和 Postiz 有什么区别？', answer: 'Postiz 是云端排程工具（$29/月起）。Frily 是本地内容生成工具（$29 买断）。一个管发，一个管写。' },
        { question: '买了换电脑怎么办？', answer: '激活码绑定 Creem 账号，换机后重新输入同一激活码即可。' },
      ];

  return (
    <section id="faq" className="px-8 py-24">
      <div className="mx-auto grid max-w-[980px] gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">FAQ</p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{english ? 'You might be wondering…' : '你可能还想了解这些。'}</h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-muted-foreground">{english ? 'Common questions about local processing, supported platforms, and pricing.' : '关于本地运行、支持平台和购买方式的常见问题。'}</p>
        </div>
        <div className="flex flex-col divide-y divide-foreground/10 border-y border-foreground/10">
          {questions.map((item, index) => (
            <details key={item.question} className="group py-5" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <p className="max-w-2xl pt-3 pr-8 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
