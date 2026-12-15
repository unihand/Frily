import { Navbar } from '@/components/navbar';
import { HeroSection } from '@/components/hero';
import { FeaturesSection } from '@/components/features';
import { Footer } from '@/components/footer';

export const metadata = {
  title: 'Frily - 你的 AI 生产力伙伴',
  description: '智能对话 · 文件操作 · 定时提醒 · 本地运行。Frily 是为 macOS 设计的智能 AI 助手，所有推理在本地运行，保护您的隐私。',
};

export default function Page() {
  return (
    <main className="bg-background">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <Footer />
    </main>
  );
}
