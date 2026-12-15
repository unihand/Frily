import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const viewport: Viewport = {
  themeColor: '#FAF9F6',
  colorScheme: 'light',
}

export const metadata: Metadata = {
  title: 'Frily — 把开发碎片变成 Build in Public 草稿',
  description: '用本地 AI 将截图、剪贴板和 Git 提交转化为 Bluesky、即刻和小红书草稿。内容留在你的 Mac。',
  keywords: 'Frily, Build in Public, 独立开发, macOS 本地 AI, Bluesky 草稿, 即刻, 小红书',
  openGraph: {
    title: 'Frily — 把开发碎片变成 Build in Public 草稿',
    description: '用本地 AI 将截图、剪贴板和 Git 提交转化为 Bluesky、即刻和小红书草稿。内容留在你的 Mac。',
    url: 'https://www.frily.work',
    siteName: 'Frily',
    images: [
      {
        url: 'https://www.frily.work/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Frily 本地 AI 助手界面预览',
      },
    ],
    locale: 'zh_CN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Frily — 把开发碎片变成 Build in Public 草稿',
    description: '用本地 AI 将截图、剪贴板和 Git 提交转化为 Bluesky、即刻和小红书草稿。内容留在你的 Mac。',
    images: ['https://www.frily.work/og-image.jpg'],
  },
  // 👇 新增：规范链接，告诉搜索引擎哪个是主站
  alternates: {
    canonical: 'https://www.frily.work',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode
}>) {
  // 👇 新增：GEO 核心 - 结构化数据 JSON-LD
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Frily',
    alternateName: 'Frily AI 助手',
    description:
        'Frily 将独立开发者的截图、剪贴板内容和 Git 提交，转化为适配 Bluesky、即刻和小红书的本地 AI 草稿。',
    applicationCategory: 'ProductivityApplication',
    operatingSystem: 'macOS 15+',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    // 用自然语言列出功能，AI 引擎容易抓取
    featureList: [
      '读取本地 Git 提交并扩写为开发日志',
      '使用 macOS Vision 在本地识别截图中的文字',
      '生成适配 Bluesky、即刻和小红书的社交媒体草稿',
      '使用本地 Gemma 模型生成内容，避免 API 费用',
      '支持幻灯片、新闻简报、网页总结、文件操作和定时提醒',
    ],
    // 突出隐私卖点
    security: '所有 AI 推理在本地设备运行，对话记录不上传云端，不收集任何个人信息。',
    downloadUrl: 'https://www.frily.work',
    softwareRequirements: 'macOS 15+ (Sequoia), Apple Silicon',
    author: {
      '@type': 'Organization',
      name: 'Frily Team',
    },
  }

  return (
      <html lang="zh-CN" className={`${geistSans.variable} ${geistMono.variable} bg-background`}>
      <head>
        {/* 👇 新增：JSON-LD 脚本 */}
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
      {children}
      {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
      </html>
  )
}
