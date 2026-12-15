import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Frily - 本地 AI 助手 + 幻灯片引擎 | Mac 离线 AI',
  description: 'Frily 是 Mac 上完全本地运行的 AI 助手，支持幻灯片生成、新闻简报、网页总结，所有数据不上传云端，保护隐私。',
  keywords: '本地AI助手, Mac AI, 离线AI, 隐私保护AI, AI幻灯片生成',
  openGraph: {
    title: 'Frily - 本地 AI 助手 + 幻灯片引擎',
    description: 'AI 生成 PPT、新闻简报、网页总结 — 全部在 Mac 本地运行，数据绝不上云。',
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
    title: 'Frily - 本地 AI 助手 + 幻灯片引擎',
    description: 'AI 生成 PPT、新闻简报、网页总结 — 全部在 Mac 本地运行，数据绝不上云。',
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
        'Mac 上完全离线的 AI 助手，支持幻灯片生成、新闻简报、网页总结、文件操作和定时提醒。所有数据本地运行，不上传云端。',
    applicationCategory: 'ProductivityApplication',
    operatingSystem: 'macOS 14+',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    // 用自然语言列出功能，AI 引擎容易抓取
    featureList: [
      'AI 自动生成专业 PPT 幻灯片，支持多种格式导出',
      '自动整理新闻资讯，生成结构清晰的新闻简报',
      '一键总结任意网页内容，快速提取核心信息',
      '本地文件操作：列出目录、读取、创建和编辑文本文件',
      '自然语言设置定时提醒，系统通知准时送达',
      '支持 Siri 和快捷指令 App，语音控制创建提醒和总结网页',
      '内置多款大语言模型，一键下载和切换，支持 GGUF 格式导入',
    ],
    // 突出隐私卖点
    security: '所有 AI 推理在本地设备运行，对话记录不上传云端，不收集任何个人信息。',
    downloadUrl: 'https://www.frily.work',
    softwareRequirements: 'macOS 14+ (Sonoma), Apple Silicon 或 Intel 芯片',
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