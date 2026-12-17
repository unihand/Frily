'use client';

import { Check, Sparkles } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';

const freeDownloadUrl = 'https://dl.frily.work/Frily.dmg';
const proDownloadUrl = 'https://apps.apple.com/cn/app/frily/id6779304997';

export function PricingSection() {
  const { language } = useLanguage();
  const english = language === 'en';
  const plans = english
    ? [
        { name: 'Free', price: '$0', term: 'Forever free', description: 'Turn your first idea into your first post.', features: ['3 generations per day', 'Screenshot OCR', 'Copy for three platforms', 'Local model management'], popular: false, cta: 'Download for free' },
        { name: 'Pro Subscription', price: '$3.99', term: '/ month', description: 'Ideal for frequent short-term creation. Cancel anytime.', features: ['Unlimited generations', 'All input sources (Git / screenshots / clipboard)', 'Future Pro feature updates'], popular: false, cta: 'Unlock in the app' },
        { name: 'Pro Lifetime', price: '$29', term: 'One-time purchase', description: 'For indie developers and content creators.', features: ['Unlimited generations', 'All input sources (Git / screenshots / clipboard)', 'Future Pro feature updates'], popular: true, cta: 'Unlock in the app' },
      ]
    : [
        { name: 'Free', price: '$0', term: '永久免费', description: '先把灵感变成第一条文案。', features: ['每天 3 次生成', '截图 OCR 识别', '三平台文案', '本地模型管理'], popular: false, cta: '免费下载' },
        { name: 'Pro 订阅', price: '$3.99', term: '/ 月', description: '适合短期高频创作，随时可取消。', features: ['无限次生成', '全部输入源（Git / 截图 / 剪贴板）', '后续 Pro 功能更新'], popular: false, cta: '下载后 App 内解锁' },
        { name: 'Pro 买断', price: '$29', term: '永久买断', description: '适合独立开发者与内容创作者。', features: ['无限次生成', '全部输入源（Git / 截图 / 剪贴板）', '后续 Pro 功能更新'], popular: true, cta: '下载后 App 内解锁' },
      ];

  return (
    <section id="pricing" className="px-8 py-24">
      <div className="mx-auto max-w-[1060px]">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">{english ? 'Clear and transparent' : '清楚透明，没有意外'}</p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{english ? 'Straightforward pricing.' : '价格透明，简单安心。'}</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{english ? 'Start for free. Choose a one-time purchase or subscription.' : '免费开始体验，买断或订阅，永久有效。'}</p>
        </div>
        <div className="mx-auto mt-10 grid gap-5 md:grid-cols-3">
          {plans.map((plan) => (
            <article key={plan.name} className={`relative flex flex-col rounded-2xl border bg-card p-6 sm:p-8 ${plan.popular ? 'border-foreground/30 shadow-lg shadow-foreground/5' : 'border-border'}`}>
              {plan.popular && <span className="absolute -top-3 right-6 inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-foreground"><Sparkles aria-hidden="true" className="size-3" />{english ? 'Most popular' : '最受欢迎'}</span>}
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <p className="mt-6 flex items-baseline gap-2"><span className="text-5xl font-semibold tracking-tight">{plan.price}</span><span className="text-sm text-muted-foreground">{plan.term}</span></p>
              <p className="mt-3 text-sm text-muted-foreground">{plan.description}</p>
              <ul className="mt-7 flex flex-col gap-3 border-t border-foreground/10 pt-6">
                {plan.features.map((feature) => <li key={feature} className="flex items-start gap-3 text-sm"><Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" /><span>{feature}</span></li>)}
              </ul>
              <a href={plan.price === '$0' ? freeDownloadUrl : proDownloadUrl} target="_blank" rel="noreferrer" className={`mt-auto inline-flex min-h-11 items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${plan.popular ? 'bg-primary text-primary-foreground hover:opacity-90' : 'border border-border bg-card text-foreground hover:border-foreground/40 hover:bg-muted'}`}>
                {plan.cta}
              </a>
            </article>
          ))}
        </div>
        <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">{english ? 'Purchase in the app. Your activation code is issued automatically after payment—paste it to unlock.' : '购买在 App 内完成。支付后自动发放激活码，粘贴即解锁。'}</p>
      </div>
    </section>
  );
}
