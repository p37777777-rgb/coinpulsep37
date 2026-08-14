import DataTable from "@/components/ui/DataTable";
import { cn, formatCurrency } from "@/lib/utils";
import Link from "next/link";
import { TrendingUp, TrendingDown } from "lucide-react";
import { fetcher } from "@/lib/Coingecko.actions";
import react, {Suspense} from "react";
import CoinOverview from "@/components/home/CoinOverview";
import { CoinOverviewFallback, CategoriesFallback, TrendingCoinsFallback } from "@/components/home/fallback";
import TrendingCoins from "@/components/home/TrendingCoins";
import Categories from "@/components/home/Categories";


const  Page = async ()=>{
    return (
        <main className="main-container">
            <section className="home-grid">
                <Suspense fallback={<CoinOverviewFallback />}>
                    <CoinOverview />
                </Suspense>

                <Suspense fallback={<TrendingCoinsFallback />}>
                    <TrendingCoins />
                </Suspense>


            </section>
            <section className="w-full mt-7 space-y-4">
                <Suspense fallback={<CategoriesFallback />} >
                    <Categories />
                </Suspense>
            </section>
        </main>
    );
}

export default Page;
/*
const Page = async () => {
    // 修复：用 try-catch 包裹 fetcher 调用。
    // 原代码直接 await，没有任何错误处理；fetcher 超时或 API 报错时，
    // 整个页面会崩溃并返回 500。现在失败时 coin 为 null，页面降级显示提示文本。
    let coin: CoinDetailsData | null = null;
    try {
        coin = await fetcher<CoinDetailsData>('coins/bitcoin', { localization: 'false' });
    } catch (err) {
        // 将错误打印到服务端日志，方便排查网络/API 问题。
        console.error('[Page] Failed to fetch bitcoin data:', err);
    }

    const trendingCoins = await fetcher<{coins:TrendingCoin[]
    }>('search/trending',{ },300);

    // 占位列定义，待趋势榜 API 接入后替换 data={[]} 为真实数据。
    const placeholderColumns: DataTableColumn<{ id: number; name: string; price: number }>[] = [
        {
            header: '币种',
            cell: (row) => <span>{row.name}</span>,
        },
        {
            header: '价格',
            cell: (row) => <span>{formatCurrency(row.price)}</span>,
        },
    ];

    return (
        <main className="main-container">
            <section className="home-grid">



            </section>
            <section className="w-full mt-7 space-y-4">
                <p>Categories</p>
            </section>
        </main>
    );
};*/

