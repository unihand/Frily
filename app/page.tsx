import { Navbar } from '@/components/navbar';
import { HeroSection } from '@/components/hero';
import { FeaturesSection } from '@/components/features';
import { HowItWorks } from '@/components/how-it-works';
import { PricingSection } from '@/components/pricing';
import { FaqSection } from '@/components/faq';
import { Footer } from '@/components/footer';

export const metadata = {
  title: 'Frily — 把开发碎片变成 Build in Public 草稿',
  description: 'Frily 读取截图、剪贴板和 Git 提交，用本地 AI 生成 Bluesky、即刻、小红书草稿。数据不离开你的 Mac。',
};

export default function Page() {
  return (
    <main className="bg-background">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <HowItWorks />
      <PricingSection />
      <FaqSection />
      <Footer />
    </main>
  );
}
