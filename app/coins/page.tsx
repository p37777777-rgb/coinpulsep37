import React from 'react'
import {fetcher} from "@/lib/Coingecko.actions";
import DataTable from "@/components/ui/DataTable";
import header from "@/components/Header";
import Link from "next/link";

import {cn, formatCurrency, formatPercentage} from "@/lib/utils";
import {TrendingDown, TrendingUp} from "lucide-react";
import CoinsPagination from "@/components/ui/CoinsPagination";

const Coins = async ({searchParams}:NextPageProps) => {

    const {page} = await searchParams;
    const currentPage = Math.max(1, Number(page) || 1);
    const perPage = 10;

    const coinsData = await fetcher<CoinMarketData[]>('coins/markets', {
        vs_currency: 'usd',
        order:'market_cap_desc',
        per_page: perPage,
        page: currentPage,
        sparkline:false,
        price_change_percentage:'24h',
    })

    const columns: DataTableColumn<CoinMarketData>[] = [
        {
            header: 'Rank',
            cellClassName: 'rank-cell',
            cell: (coin) => (
                <>
                    #{coin.market_cap_rank}
                    <Link
                        href={`/coins/${coin.id}`}
                        aria-label={`View ${coin.name}`}
                    />
                </>
            ),
        },
        {
            header: 'Token',
            cellClassName: 'token-cell',
            cell: (coin) => (
                <div className="token-info">
                    <img src={coin.image} alt={coin.name} width={36}height={36} />
                    <p>
                        {coin.name}({coin.symbol.toUpperCase()})
                    </p>
                </div>
            )
        },
        {
            header: 'Price',
            cellClassName: 'price-cell',
            cell: (coin) => formatCurrency(coin.current_price)
        },
        {
            header: '24h Change',
            cellClassName: 'change-cell',
            cell: (coin) => {
                const isTrendingUp = coin.price_change_percentage_24h>0;
                return(
                    //负号是数字自带的
                    <span className={
                        cn('change-value',{
                            'text-green-600':isTrendingUp,
                            'text-red-500':!isTrendingUp,
                        })}
                    >
                        <p className="flex items-center">
                            {isTrendingUp ? (
                                <TrendingUp width={20} height={20} />
                            ) : (
                                <TrendingDown width={20} height={20} />
                            )}
                        </p>
                        {isTrendingUp && '+'}
                        {formatPercentage(coin.price_change_percentage_24h)}
                    </span>
                )
            },
        },
        {
            header: 'Market Cap',
            cellClassName: 'market-cap-cell',
            cell: (coin) => formatCurrency(coin.market_cap),
        }
    ];

    const hasMorePage = coinsData.length === perPage;
    const estimatedPages = currentPage >= 100
        ?Math.ceil(currentPage / 100)*100+100
        :100;

return(
        <main id="coins-page">
            <div className="content">
                <h4>All Coins</h4>

                <DataTable
                    tableClassName="coins-table"
                    columns={columns}
                    data ={coinsData}
                    rowKey={(coin)=>coin.id}
                />
                <CoinsPagination
                    currentPage = {currentPage}
                    totalPages = {estimatedPages}
                    hasMorePages = {hasMorePage}
                />
            </div>
        </main>
    )
}
export default Coins
