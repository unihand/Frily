import { LanguageProvider } from '@/components/language-provider';
import { Navbar } from '@/components/navbar';
import { HeroSection } from '@/components/hero';
import { FeaturesSection } from '@/components/features';
import { HowItWorks } from '@/components/how-it-works';
import { PricingSection } from '@/components/pricing';
import { FaqSection } from '@/components/faq';
import { CapabilitiesSection } from '@/components/capabilities';
import { Footer } from '@/components/footer';

export const metadata = {
  title: 'Frily — 把灵感变成多平台内容文案',
  description: 'Frily 读取截图、剪贴板和 Git 提交，用本地 AI 生成多平台文案。数据不离开你的 Mac。',
};

export default function Page() {
  return (
    <LanguageProvider>
      <main className="bg-background">
        <Navbar />
        <HeroSection />
        <FeaturesSection />
        <HowItWorks />
        <PricingSection />
        <FaqSection />
        <CapabilitiesSection />
        <Footer />
      </main>
    </LanguageProvider>
  );
}
