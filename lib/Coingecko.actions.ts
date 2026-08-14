'use server';
import qs from 'query-string';

// 从环境变量读取 CoinGecko 的 Base URL 和 API Key
// 对应 .env.local 中的 COINGECKO_BASE_URL / COINGECKO_API_KEY
const BASE_URL = process.env.COINGECKO_BASE_URL;
const API_KEY = process.env.COINGECKO_API_KEY;

// 启动时校验必要环境变量，缺失则直接报错，避免运行时出现难以定位的 undefined
if (!BASE_URL) throw new Error('Missing BASE_URL');
if (!API_KEY) throw new Error('Missing API_KEY');

/**
 * 通用 CoinGecko API 请求函数
 *
 * @param endpoint  - API 路径，例如 'coins/bitcoin'
 * @param params    - 查询参数，null/undefined/空字符串 会自动过滤
 * @param revalidate - Next.js ISR 缓存时间（秒），默认 60s
 *                    修复：原写法 revalidate:60 是字面量类型注解而非默认值，此处改为正确的 number = 60
 * @param timeoutMs - 请求超时时间（毫秒），默认 8000ms
 *                    修复：原代码无超时限制，国内访问 coingecko.com 网络不通时
 *                    fetch 会无限挂起，导致页面请求永远不返回（表现为"npm run dev 超时"）
 *                    现在通过 AbortController 在 timeoutMs 后主动中止请求
 */
export async function fetcher<T>(
    endpoint: string,
    params: QueryParams,
    revalidate: number = 60,   // 修复：原为错误的字面量类型 revalidate:60
    timeoutMs: number = 8000,  // 新增：请求超时，防止网络不通时无限等待
): Promise<T> {
    // 拼接完整 URL，自动跳过空值参数
    const url = qs.stringifyUrl(
        { url: `${BASE_URL}/${endpoint}`, query: params },
        { skipEmptyString: true, skipNull: true },
    );

    // 用 AbortController 实现请求超时：timeoutMs 后自动 abort
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    let response: Response;
    try {
        response = await fetch(url, {
            headers: {
                'x-cg-demo-api-key': API_KEY,
                'Content-Type': 'application/json',
            } as Record<string, string>,
            next: { revalidate }, // Next.js 增量静态再生缓存配置
            signal: controller.signal, // 绑定 AbortSignal，超时时自动取消
        });
    } catch (err) {
        clearTimeout(timer); // 请求已结束，清除超时计时器
        // AbortError 说明是我们主动超时触发的，抛出更友好的错误信息
        if (err instanceof Error && err.name === 'AbortError') {
            throw new Error(`Request timed out after ${timeoutMs}ms: ${endpoint}`);
        }
        throw err; // 其他网络错误直接向上抛出
    }
    clearTimeout(timer); // 请求成功，清除超时计时器

    // HTTP 状态码非 2xx，尝试解析响应体中的错误信息
    if (!response.ok) {
        const errorBody: CoinGeckoErrorBody = await response.json().catch(() => ({}));
        throw new Error(
            `API Error ${response.status}: ${errorBody.error || response.statusText}`,
        );
    }

    return response.json();
}

export async function getPools(
    id: string,
    network?: string | null,
    contractAddress?: string | null,
): Promise<PoolData> {
    const fallback: PoolData = {
        id: '',
        address: '',
        name: '',
        network: '',
    };

    if (network && contractAddress) {
        try {
            const poolData = await fetcher<{ data: PoolData[] }>(
                `/onchain/networks/${network}/tokens/${contractAddress}/pools`,
                {},
            );

            return poolData.data?.[0] ?? fallback;
        } catch (error) {
            console.log(error);
            return fallback;
        }
    }

    try {
        const poolData = await fetcher<{ data: PoolData[] }>('/onchain/search/pools', { query: id });

        return poolData.data?.[0] ?? fallback;
    } catch {
        return fallback;
    }
}
