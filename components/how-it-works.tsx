import { Clipboard, Cpu, Copy } from 'lucide-react';

const steps = [
  { number: '01', icon: Clipboard, title: '捕获灵感', description: '粘贴代码、读取 Git，或直接截屏。' },
  { number: '02', icon: Cpu, title: '本地生成', description: 'Gemma 模型在 Mac 上推理，零 API 费用。' },
  { number: '03', icon: Copy, title: '复制发布', description: '一键复制三平台草稿，粘贴到对应 App 即发。' },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="px-5 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">简单到刚刚好</p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">三步，30 秒出稿。</h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <article key={step.number} className="relative rounded-2xl border border-foreground/10 bg-card p-6 sm:p-8">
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
