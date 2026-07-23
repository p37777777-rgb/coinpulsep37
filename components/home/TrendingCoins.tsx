import React from 'react'
import {fetcher} from "@/lib/Coingecko.actions";
import Link from "next/link";
import {cn, formatCurrency} from "@/lib/utils";
import {TrendingDown, TrendingUp} from "lucide-react";
import DataTable from "@/components/ui/DataTable";

const TrendingCoins = async () => {
    const trendingCoins = await fetcher<{
        coins: TrendingCoin[] }>
    ('search/trending', {}, 300);

    const columns: DataTableColumn<TrendingCoin>[] = [
        {
            header: 'Name',
            cellClassName: 'name-cell',
            // 渲染币种名称 + 图标，点击跳转到币种详情页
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
            // 根据 24h 涨跌幅决定颜色和图标方向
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

    return(
        <div id="trending-coins">
        <h4>Trending coins</h4>
    {/* 趋势榜表格，data 待接入真实 API 后替换 */}
    <div id="trending-coins">
        <DataTable
            data={trendingCoins.coins.slice(0,6)|| [] }
            columns={columns}
            rowKey={(coin) => coin.item.id}
            tableClassName="trending-coins-table"
            headerCellClassName="py-3!"
            bodyCellClassName="py-2!"
        />
    </div>
        </div>
    )
}
export default TrendingCoins
