import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
    title: '服务条款 - Frily',
    description: 'Frily 用户协议与服务条款。',
};

export default function TermsPage() {
    return (
        <>
            {/* 在 <head> 中嵌入 JSON-LD 结构化数据 */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "WebPage",
                        "name": "服务条款 - Frily",
                        "description": "Frily 用户协议与服务条款，规定了软件使用许可、免责声明和责任限制。",
                        "url": "https://www.frily.work/terms",
                        "inLanguage": "zh-CN",
                        "about": {
                            "@type": "Thing",
                            "name": "服务条款"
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
                        <h1 className="text-3xl font-bold text-foreground">服务条款</h1>
                        <p className="text-sm text-muted-foreground mt-2">欢迎使用 frily！</p>
                    </div>
                </div>

                {/* Content */}
                <div className="max-w-3xl mx-auto px-6 py-12">
                    <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
                        <section className="space-y-2">
                            <p>
                                本协议由您（以下简称"用户"或"您"）与 frily APP（以下简称"我们"或"本软件"）共同签署。本软件是一款运行于 macOS 平台的 <strong>本地 AI 桌面助手</strong> 应用。
                            </p>
                            <p>
                                在您使用本软件之前，请仔细阅读本协议的全部内容。一旦您下载、安装或使用本软件，即视为您已阅读、理解并同意受本协议所有条款的约束。
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="font-semibold text-foreground text-lg">1. 接受本协议</h2>
                            <p>
                                通过下载、安装或使用本软件，即表示您同意受本用户协议（以下简称"协议"）的约束。如果您不同意本协议的任何条款，请勿使用本软件。
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="font-semibold text-foreground text-lg">2. 许可范围</h2>
                            <p className="font-semibold text-foreground">2.1 授予许可：</p>
                            <p>
                                我们授予您有限的、非独占的、不可转让的许可，允许您在自己拥有或控制的 macOS 设备上安装和使用本软件，仅限于 <strong>非商业或您个人授权的合法用途</strong>。
                            </p>
                            <p className="font-semibold text-foreground">2.2 使用限制：您不得：</p>
                            <ul className="list-disc list-inside space-y-1">
                                <li>对本软件进行反向工程、反编译或反汇编</li>
                                <li>修改、改编或创建本软件的衍生作品</li>
                                <li>将本软件用于任何非法目的</li>
                                <li>将本软件用于任何可能损害、禁用或影响本软件正常运行的用途</li>
                            </ul>
                        </section>

                        <section className="space-y-2">
                            <h2 className="font-semibold text-foreground text-lg">3. 本地运行与隐私</h2>
                            <p className="font-semibold text-foreground">3.1</p>
                            <p>本软件的所有 AI 推理功能均在 <strong>本地设备</strong> 上运行。</p>
                            <p className="font-semibold text-foreground">3.2</p>
                            <p>您的对话内容、文件操作记录均 <strong>不会上传</strong> 到任何云端服务器。</p>
                            <p className="font-semibold text-foreground">3.3</p>
                            <p>我们建议您定期备份重要数据，本软件 <strong>不对本地数据丢失</strong> 承担责任。</p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="font-semibold text-foreground text-lg">4. 免责声明</h2>
                            <p className="font-semibold text-foreground">4.1 <strong>"按原样"提供</strong>：</p>
                            <p>
                                本软件按"原样"提供，<strong>不附带</strong> 任何明示或暗示的保证，包括但不限于适销性、特定用途适用性的暗示保证。
                            </p>
                            <p className="font-semibold text-foreground">4.2 AI 生成内容：</p>
                            <p>
                                本软件使用本地 AI 模型生成内容。生成结果可能包含不准确、不适当或令人不适的内容。我们 <strong>对生成内容的质量和准确性不作任何保证</strong>。
                            </p>
                            <p className="font-semibold text-foreground">4.3 操作风险：</p>
                            <p>
                                本软件可执行文件操作（如读取、写入文件，执行终端命令）。请谨慎使用，我们 <strong>对因使用本软件造成的任何数据丢失或系统问题不承担责任</strong>。
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="font-semibold text-foreground text-lg">5. 责任限制</h2>
                            <p>
                                在适用法律允许的最大范围内，我们 <strong>不对</strong> 任何间接、附带、特殊、后果性或惩罚性损害赔偿承担责任，包括但不限于利润损失、数据丢失、业务中断等，即使已被告知可能发生此类损害。
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="font-semibold text-foreground text-lg">6. 终止</h2>
                            <p>
                                您可随时卸载本软件以终止本协议。如果您违反本协议的任何条款，本协议将自动终止，且无需另行通知。
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="font-semibold text-foreground text-lg">7. 适用法律</h2>
                            <p>
                                本协议受 <strong>中华人民共和国法律</strong> 管辖，不考虑其冲突法原则。
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="font-semibold text-foreground text-lg">8. 协议变更</h2>
                            <p>
                                我们保留随时修改本协议的权利。修改后的协议将在本页面发布，并更新顶部的"最后更新日期"。您继续使用本软件即表示接受修改后的协议。
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h2 className="font-semibold text-foreground text-lg">9. 联系我们</h2>
                            <p>如有任何问题，请通过以下方式联系我们：</p>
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