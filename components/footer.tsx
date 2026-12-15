import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Copyright */}
          <div className="space-y-2">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mac_256-TNn5iYjyD49fy0XjWce9e5HyHBL8lT.png"
              alt="Frily Logo"
              className="w-8 h-8"
            />
            <p className="text-sm text-muted-foreground">
              © 掌上互联（北京）信息技术有限公司
            </p>
          </div>

          {/* Legal Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground text-sm">法律条款</h4>
            <div className="space-y-2">
              <Link
                href="/privacy"
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                隐私政策
              </Link>
              <Link
                href="/terms"
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                服务条款
              </Link>
            </div>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground text-sm">资源</h4>
            <div className="space-y-2">
              <Link
                href="/faq"
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                常见问题
              </Link>
              <Link
                href="/guide"
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                使用指南
              </Link>
              <Link
                href="/blog"
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                官方博客
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground text-sm">联系我们</h4>
            <a
              href="mailto:hello@frily.work"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
              hello@frily.work
            </a>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8">
          <p className="text-xs text-muted-foreground text-center">
            Frily 是您的 Mac 智能助手。所有功能均在本地运行，保护您的隐私。
          </p>
        </div>
      </div>
    </footer>
  );
}
