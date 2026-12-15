import { GitCommitHorizontal, ScanText, Share2 } from 'lucide-react';

const features = [
  {
    icon: GitCommitHorizontal,
    title: 'Git 提交自动扩写',
    description: '写完代码顺手 commit 了一句，Frily 读取本地仓库，自动扩写成开发日志。',
    detail: '从 commit message 到可发布的开发故事',
  },
  {
    icon: ScanText,
    title: '截图 OCR 识别',
    description: '刷到好帖截个图，本地 Vision 框架识别中英文文字，直接进草稿箱。',
    detail: 'macOS Vision · 本地识别',
  },
  {
    icon: Share2,
    title: '三平台草稿适配',
    description: '一次生成，自动适配 Bluesky 极客风、即刻口语化、小红书情绪化文案。',
    detail: '一个灵感 · 三种表达',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="border-y border-foreground/10 bg-card px-5 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">少一点切换，多一点创作</p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">你知道该发帖，但你就是没时间发。</h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="group rounded-2xl border border-foreground/10 bg-background p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 sm:p-7">
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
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
