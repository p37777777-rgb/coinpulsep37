import React from 'react'
import {fetcher} from "@/lib/Coingecko.actions";
import Link from "next/link";
import {cn, formatCurrency} from "@/lib/utils";
import {TrendingDown, TrendingUp} from "lucide-react";
import DataTable from "@/components/ui/DataTable";

const TrendingCoins = async () => {
    let trendingCoins: { coins: TrendingCoin[] } | null = null;
    try {
        trendingCoins = await fetcher<{ coins: TrendingCoin[] }>(
            'search/trending', {}, 300
        );
    } catch (err) {
        console.error('[TrendingCoins] Failed to fetch:', err);
    }

    const columns: DataTableColumn<TrendingCoin>[] = [
        {
            header: 'Name',
            cellClassName: 'name-cell',
            cell: (coin) => {
                const item = coin.item;
                return (
                    <Link href={`/coins/${item.id}`}>
                        <img src={item.large} alt={item.name} width={36} height={36} />
                        <p>{item.name}</p>
                    </Link>
                );
            },
        },
        {
            header: '24h Change',
            cellClassName: 'name-cell',
            cell: (coin) => {
                const item = coin.item;
                const isTrendingUp = item.data.price_change_percentage_24h.usd > 0;
                return (
                    <div className={cn('price-change', isTrendingUp ? 'text-green-500' : 'text-red-500')}>
                        <p>
                            {isTrendingUp ? (
                                <TrendingUp width={16} height={16} />
                            ) : (
                                <TrendingDown width={16} height={16} />
                            )}
                        </p>
                    </div>
                );
            },
        },
        {
            header: 'Price',
            cellClassName: 'price-cell',
            cell: (coin) => formatCurrency(coin.item.data.price),
        },
    ];

    return (
        <div id="trending-coins">
            <h4>Trending coins</h4>
            {trendingCoins ? (
                <div>
                    <DataTable
                        data={trendingCoins.coins.slice(0, 6) || []}
                        columns={columns}
                        rowKey={(coin) => coin.item.id}
                        tableClassName="trending-coins-table"
                        headerCellClassName="py-3!"
                        bodyCellClassName="py-2!"
                    />
                </div>
            ) : (
                <p className="text-muted-foreground text-sm px-5">
                    数据加载失败，请检查网络连接。
                </p>
            )}
        </div>
    )
}
export default TrendingCoins