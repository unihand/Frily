import { FileText, Globe, Clock, Copy, Zap, Package, Lock, Settings, Sparkles, MessageCircle, Presentation, Newspaper } from 'lucide-react';

const features = [
  {
    icon: Presentation,
    title: '幻灯片',
    description: '告别加班做PPT：AI一键生成专业大纲与幻灯片。支持多种格式的导出。',
    image: '/features/slides.png',
  },
  {
    icon: Newspaper,
    title: '新闻简报',
    description: '快速掌握资讯：自动整理新闻，生成结构化简报。',
    image: '/features/news-briefing.png',
  },
  {
    icon: FileText,
    title: '文件操作',
    description: '列出目录内容，读取、创建、编辑文件，支持多种文本格式。',
    image: '/features/file-operations.png',
  },
  {
    icon: Globe,
    title: '网页总结',
    description: '10倍速阅读：输入网址，AI秒级提炼文章核心。',
    image: '/features/web-summarization.png',
  },
  {
    icon: Clock,
    title: '定时提醒',
    description: '使用自然语言设置提醒，例如"提醒我30分钟后开会"，到时间系统通知。',
    image: '/features/reminders.png',
  },
  // {
  //   icon: Copy,
  //   title: '剪贴板助手',
  //   description: '快速复制、粘贴，管理剪贴板内容。',
  //   image: '/features/clipboard.png',
  // },
  {
    icon: Zap,
    title: '快捷指令集成',
    description: '支持 Siri 和快捷指令 App，用语音创建提醒、总结网页。',
    image: '/features/shortcuts.png',
  },
  {
    icon: Package,
    title: '能力市场',
    description: '按需开启工具，包括列出目录、读取文件、写入文件、打开网页、剪贴板、总结网页、定时提醒。',
    image: '/features/marketplace.png',
  },
  {
    icon: Lock,
    title: '隐私安全',
    description: '所有 AI 推理在本地设备运行，对话记录不上传云端，不收集任何个人信息。',
    highlight: true,
    image: '/features/privacy.png',
  },
  {
    icon: Settings,
    title: '模型管理',
    description: '内置多款推荐模型，一键下载、切换、删除，支持 GGUF 格式模型导入。',
    image: '/features/models.png',
  },
  {
    icon: MessageCircle,
    title: '原生体验',
    description: '菜单栏常驻，一键呼出，支持全局快捷键 Command + Shift + A，深色浅色模式自适应，流式对话逐字显示。',
    image: '/features/native.png',
  },
  {
    icon: Sparkles,
    title: '智能对话',
    description: '多轮对话记忆，快速意图识别，支持中英文。',
    image: '/features/conversations.png',
  },
];

export function FeaturesSection() {
  return (
      <section className="py-20 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold text-foreground">强大的功能特性</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Frily 为您的 Mac 提供全面的智能助手功能
            </p>
          </div>

          <div className="grid gap-12">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isEven = index % 2 === 1;

              return (
                  <div
                      key={index}
                      className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                          isEven ? 'lg:grid-flow-dense' : ''
                      }`}
                  >
                    {/* Text Content */}
                    <div className={`space-y-4 ${isEven ? 'lg:order-2' : ''}`}>
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                          <Icon className="w-6 h-6 text-accent-foreground" />
                        </div>
                        <h3 className="text-2xl font-bold text-foreground">{feature.title}</h3>
                      </div>

                      {feature.highlight && (
                          <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                            本地安全
                          </div>
                      )}

                      <p className="text-lg text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>

                    {/* Visual Container */}
                    <div className={`flex justify-center ${isEven ? 'lg:order-1' : ''}`}>
                      <div className="w-full aspect-[16/10] rounded-2xl bg-gradient-to-br from-slate-50 via-stone-50 to-gray-100 p-6 shadow-sm flex items-center justify-center relative overflow-hidden">
                        {/* Subtle inner shadow */}
                        <div className="absolute inset-0 rounded-2xl shadow-inset-sm pointer-events-none"></div>

                        {/* Image */}
                        <div className="relative w-full h-full">
                          <img
                              src={feature.image}
                              alt={feature.title}
                              className="w-full h-full object-cover rounded-lg border border-black/5 shadow-lg"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
              );
            })}
          </div>
        </div>
      </section>
  );
}
