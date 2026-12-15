// app/api/unsplash/search/route.ts

import { NextRequest, NextResponse } from 'next/server';

// ==================== 1. 内存限流器配置 ====================
interface RateLimitRecord {
    count: number;
    resetTime: number;
}

// 使用 Map 存储 IP 请求记录
const rateLimitMap = new Map<string, RateLimitRecord>();

const LIMIT_PER_MINUTE = 25; // 每分钟最多 25 次请求
const WINDOW_MS = 60 * 1000;  // 1 分钟窗口

/**
 * 检查当前 IP 是否超出频率限制
 */
function isRateLimited(ip: string): { isLimited: boolean; remaining: number; resetInSeconds: number } {
    const now = Date.now();
    const record = rateLimitMap.get(ip);

    // 定期清理过期的 IP 记录，防止内存无限增长
    if (rateLimitMap.size > 5000) {
        for (const [key, value] of rateLimitMap.entries()) {
            if (now > value.resetTime) {
                rateLimitMap.delete(key);
            }
        }
    }

    // 1. 如果没有记录或记录已过期，初始化/重置
    if (!record || now > record.resetTime) {
        rateLimitMap.set(ip, {
            count: 1,
            resetTime: now + WINDOW_MS,
        });
        return {
            isLimited: false,
            remaining: LIMIT_PER_MINUTE - 1,
            resetInSeconds: 60,
        };
    }

    // 2. 如果还在窗口期内，判断是否超限
    if (record.count >= LIMIT_PER_MINUTE) {
        const resetInSeconds = Math.ceil((record.resetTime - now) / 1000);
        return {
            isLimited: true,
            remaining: 0,
            resetInSeconds: Math.max(resetInSeconds, 1),
        };
    }

    // 3. 次数 +1 并放行
    record.count += 1;
    const resetInSeconds = Math.ceil((record.resetTime - now) / 1000);
    return {
        isLimited: false,
        remaining: LIMIT_PER_MINUTE - record.count,
        resetInSeconds: Math.max(resetInSeconds, 1),
    };
}

// ==================== 2. API 处理逻辑 ====================
export async function GET(request: NextRequest) {
    // 从 Header 或 Vercel 注入信息中提取客户端真实 IP
    const forwardedFor = request.headers.get('x-forwarded-for');
    const clientIp = forwardedFor
        ? forwardedFor.split(',')[0].trim()
        : request.ip || '127.0.0.1';

    // 执行 IP 限流检查
    const { isLimited, remaining, resetInSeconds } = isRateLimited(clientIp);

    // 构建标准的 RateLimit Header（方便客户端了解额度）
    const headers = new Headers({
        'X-RateLimit-Limit': String(LIMIT_PER_MINUTE),
        'X-RateLimit-Remaining': String(remaining),
        'X-RateLimit-Reset': String(resetInSeconds),
    });

    // 如果超出频次，拦截并返回 429
    if (isLimited) {
        return NextResponse.json(
            {
                error: 'Too Many Requests',
                message: `请求过于频繁，请在 ${resetInSeconds} 秒后重试。`,
            },
            {
                status: 429,
                headers,
            }
        );
    }

    // 获取 URL 参数
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('query');
    const perPage = searchParams.get('per_page') || '1';
    const orientation = searchParams.get('orientation') || 'landscape';

    if (!query) {
        return NextResponse.json({ error: 'Query parameter is required' }, { status: 400, headers });
    }

    const UNSPLASH_ACCESS_KEY = process.env.UNSPLASH_ACCESS_KEY;
    if (!UNSPLASH_ACCESS_KEY) {
        return NextResponse.json({ error: 'Server key configuration error' }, { status: 500, headers });
    }

    try {
        // 代理请求到 Unsplash API
        const unsplashUrl = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
            query
        )}&per_page=${perPage}&orientation=${orientation}`;

        const res = await fetch(unsplashUrl, {
            headers: {
                Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
            },
            next: { revalidate: 300 }, // 保留 5 分钟边缘缓存
        });

        if (!res.ok) {
            return NextResponse.json(
                { error: `Unsplash API returned ${res.status}` },
                { status: res.status, headers }
            );
        }

        const data = await res.json();
        return NextResponse.json(data, { status: 200, headers });
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500, headers });
    }
}