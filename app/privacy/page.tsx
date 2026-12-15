import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
    title: '隐私政策 - Frily',
    description: 'Frily 隐私政策：所有 AI 推理在本地运行，保护您的隐私。',
};

export default function PrivacyPage() {
    return (
        <>
            {/* 在 <head> 中嵌入 JSON-LD 结构化数据 */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "WebPage",
                        "name": "隐私政策 - Frily",
                        "description": "Frily 应用如何收集、使用和保护您的个人信息",
                        "url": "https://www.frily.work/privacy",
                        "inLanguage": "zh-CN",
                        "about": {
                            "@type": "Thing",
                            "name": "隐私政策"
                        }
                    })
                }}
            />
            <main className="bg-background min-h-screen">
                {/* Header */}
                <div className="border-b border-border bg-card">
                    <div className="max-w-3xl mx-auto px-6 py-6">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            返回首页
                        </Link>
                        <h1 className="text-3xl font-bold text-foreground">隐私政策</h1>
                        <p className="text-sm text-muted-foreground mt-2">最后更新日期：2026年6月9日</p>
                    </div>
                </div>

                {/* Content */}
                <div className="max-w-3xl mx-auto px-6 py-12">
                    <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
                        <section className="space-y-2">
                            <h2 className="font-semibold text-foreground text-lg">本地运行</h2>
                            <p className="font-semibold text-foreground">核心承诺：</p>
                            <p>
                                frily 的所有 AI 推理功能均在 <strong>本地设备</strong> 上运行，您的对话内容和文件 <strong>绝不会上传</strong> 到任何云端服务器，我们高度重视您的隐私保护。
                            </p>
                            <p>
                                frily（以下简称"本应用"）是一款运行于 macOS 平台的 AI 桌面助手应用。本隐私政策旨在说明我们如何收集、使用和保护您的信息。
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="font-semibold text-foreground text-lg">1. 我们收集的信息</h2>
                            <p>本应用设计以隐私优先为原则，我们 <strong>不会收集</strong> 以下信息：</p>
                            <ul className="list-disc list-inside space-y-1">
                                <li><strong>不会上传</strong> 您的对话内容</li>
                                <li><strong>不会上传</strong> 您的文件内容</li>
                                <li><strong>不会收集</strong> 您的使用行为数据</li>
                                <li><strong>不会收集</strong> 您的个人信息（如姓名、邮箱等）</li>
                            </ul>
                            <p className="pt-4 font-semibold text-foreground">仅在本地存储的信息</p>
                            <p>为了提供核心功能，以下信息 <strong>仅存储在您的本地设备</strong> 中：</p>
                            <ul className="list-disc list-inside space-y-1 mt-2">
                                <li><span className="font-semibold">对话历史</span> - 您的 Mac 本地硬盘，支持多轮对话上下文</li>
                                <li><span className="font-semibold">用户偏好设置</span> - 您的 Mac 本地硬盘，保存您的个性化设置（如昵称、主题等）</li>
                                <li><span className="font-semibold">用户头像</span> - 您的 Mac 本地硬盘，在聊天界面中显示</li>
                            </ul>
                            <p className="pt-2">
                                上述所有信息均 <strong>不会被上传</strong> 到我们的服务器或任何第三方服务器。
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="font-semibold text-foreground text-lg">2. 第三方服务</h2>
                            <p>frily 可能与您本地部署的其他 AI 服务进行交互：</p>
                            <ul className="list-disc list-inside space-y-1 mt-2">
                                <li><span className="font-semibold">Ollama（如使用）</span> - 本地 HTTP 请求，<strong>仅在设备本地传输</strong>，不经过互联网</li>
                            </ul>
                            <p className="pt-2">
                                这些服务均在您的本地设备上运行，<strong>不存在数据外传</strong>。同时，本应用不集成任何第三方分析、广告或行为统计 SDK。
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="font-semibold text-foreground text-lg">3. 数据存储与安全</h2>
                            <ul className="space-y-2">
                                <li><span className="font-semibold">存储路径：</span>所有本地数据均安全存储在您 Mac 的沙盒或 <code className="bg-muted px-1 py-0.5 rounded text-xs">~/Library/Application Support/frily/</code> 目录下。</li>
                                <li><span className="font-semibold">记忆控制：</span>您可以随时通过应用内的"记忆管理"功能手动清空或管理对话历史。</li>
                                <li><span className="font-semibold">彻底清除：</span>卸载应用或删除上述本地目录后，所有本地数据将被 <strong>永久移除</strong>。</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h2 className="font-semibold text-foreground text-lg">4. 您的权利</h2>
                            <p>您可以随时自主控制您的数据：</p>
                            <ul className="list-disc list-inside space-y-1 mt-2">
                                <li>查看本地存储的信息。</li>
                                <li>清除全部或部分对话历史。</li>
                                <li>删除应用（将同时清除所有本地关联数据）。</li>
                                <li>拒绝使用本应用（不使用即不会产生任何本地数据）。</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h2 className="font-semibold text-foreground text-lg">5. 儿童隐私</h2>
                            <p>
                                本应用不针对 13 岁以下儿童，也不会故意（knowingly）收集任何儿童的个人信息。
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="font-semibold text-foreground text-lg">6. 隐私政策的变更</h2>
                            <p>
                                我们可能会不时更新本隐私政策。更新版本将在本页面发布，并同步更新页面顶部的"最后更新日期"。
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="font-semibold text-foreground text-lg">7. 联系我们</h2>
                            <p>如果您对本隐私政策或本地隐私实践有任何疑问，请通过以下方式联系我们：</p>
                            <ul className="space-y-1 mt-2">
                                <li>邮箱：785645599@qq.com</li>
                                <li>网站：www.unihand.com</li>
                            </ul>
                            <p className="pt-4">
                                © 2026 frily App. All rights reserved.
                            </p>
                        </section>
                    </div>
                </div>
            </main>
        </>
    );
}