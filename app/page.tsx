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
    // 淇锛氱敤 try-catch 鍖呰９ fetcher 璋冪敤
    // 鍘熶唬鐮佺洿锟?await 娌℃湁浠讳綍閿欒澶勭悊锛沠etcher 瓒呮椂锟?API 鎶ラ敊鏃讹紝
    // 鏁翠釜椤甸潰浼氬穿婧冭繑锟?500銆傜幇鍦ㄥけ璐ユ椂 coin 锟?null锛岄〉闈㈤檷绾ф樉绀烘彁绀烘枃锟?    let coin: CoinDetailsData | null = null;
    try {
        coin = await fetcher<CoinDetailsData>('coins/bitcoin', { localization: 'false' });
    } catch (err) {
        // 灏嗛敊璇墦鍗板埌鏈嶅姟绔棩蹇楋紝鏂逛究鎺掓煡缃戠粶/API 闂
        console.error('[Page] Failed to fetch bitcoin data:', err);
    }

    const trendingCoins = await fetcher<{coins:TrendingCoin[]
    }>('search/trending',{ },300);

    // 鍗犱綅鍒楀畾涔夛紝寰呰秼鍔挎 API 鎺ュ叆鍚庢浛锟?data={[]} 涓虹湡瀹炴暟锟?    const placeholderColumns: DataTableColumn<{ id: number; name: string; price: number }>[] = [
        {
            header: '甯佺',
            cell: (row) => <span>{row.name}</span>,
        },
        {
            header: '浠锋牸',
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

