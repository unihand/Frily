import { ChevronDown } from 'lucide-react';

const questions = [
  {
    question: '数据真的不上传吗？',
    answer: '真的。截图 OCR 用 macOS 原生 Vision 框架，文本生成用本地 Gemma 模型。不发送任何内容到服务器。',
  },
  {
    question: '支持哪些平台？',
    answer: '目前是 Bluesky、即刻、小红书。后续根据用户投票增加 X、Mastodon 等。',
  },
  {
    question: '和 Postiz 有什么区别？',
    answer: 'Postiz 是云端排程工具（$29/月起）。Frily 是本地内容生成工具（$29 买断）。一个管发，一个管写。',
  },
  {
    question: '买了换电脑怎么办？',
    answer: '激活码绑定 Creem 账号，换机后重新输入同一激活码即可。',
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="px-5 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">FAQ</p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">你可能还想了解这些。</h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-muted-foreground">关于本地运行、支持平台和购买方式的常见问题。</p>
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
