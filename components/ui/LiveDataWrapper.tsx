'use client'
import React from 'react'
import {TrendingDown, TrendingUp} from "lucide-react";
import {Separator} from "@/components/ui/separator";
import CandleStickChart from "@/components/ui/CandleStickChart";
import DataTable from "@/components/ui/DataTable";
import {formatCurrency, timeAgo} from "@/lib/utils";
import CoinHeader from "@/components/ui/CoinHeader";

const LiveDataWrapper = ({
                             coinId,
                             coin,
                             coinOHLCData}:LiveDataProps) => {
    const recentTrades = coin.tickers
        .filter((ticker) => Number.isFinite(ticker.converted_last?.usd) && ticker.timestamp)
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
        .slice(0, 8);

    const isPriceUp = coin.market_data.price_change_percentage_24h_in_currency.usd >= 0;
    const TrendIcon = isPriceUp ? TrendingUp : TrendingDown;

    const tradeColumns: DataTableColumn<Ticker>[] = [
        {
            header: "Market",
            cell: (ticker) => <span className="font-semibold text-green-300">{ticker.market.name}</span>,
            cellClassName: "price-cell",
        },
        {
            header: "Pair",
            cell: (ticker) => <span className="uppercase text-purple-100/70">{ticker.base}/{ticker.target}</span>,
            cellClassName: "amount-cell",
        },
        {
            header: "Price",
            cell: (ticker) => (
                <span className="inline-flex items-center justify-end gap-1.5 font-semibold">
                    {formatCurrency(ticker.converted_last.usd)}
                    <TrendIcon
                        size={16}
                        className={isPriceUp ? "text-green-400" : "text-red-400"}
                        aria-label={isPriceUp ? "Price increased in the last 24 hours" : "Price decreased in the last 24 hours"}
                    />
                </span>
            ),
            cellClassName: "value-cell text-right",
        },
        {
            header: "Updated",
            cell: (ticker) => timeAgo(ticker.timestamp),
            cellClassName: "time-cell text-right text-purple-100/60",
        },
    ];

    return (
        <section id="live-data-wrapper">
            <CoinHeader
                name = {coin.name}
                image = {coin.image.large}
                livePrice = {coin.market_data.current_price.usd}
                livePriceChangePercentage24h = {coin.market_data.price_change_percentage_24h_in_currency.usd}
                priceChangePercentage30d = {coin.market_data.price_change_percentage_30d_in_currency.usd}
                priceChange24h = {coin.market_data.price_change_24h_in_currency.usd}
            />
            <Separator className="divider" />
            <div className="trend">
                <CandleStickChart coinId={coinId} data={coinOHLCData} />
            </div>
            <Separator className="divider" />
            <section className="trades" aria-labelledby="recent-trades-title">
                <h4 id="recent-trades-title">Recent Trades</h4>
                {recentTrades.length > 0 ? (
                    <DataTable
                        columns={tradeColumns}
                        data={recentTrades}
                        rowKey={(ticker, index) => `${ticker.market.name}-${ticker.base}-${ticker.target}-${ticker.timestamp}-${index}`}
                        tableClassName="trades-table"
                    />
                ) : (
                    <div className="rounded-xl border border-dashed border-purple-100/10 bg-dark-500 px-5 py-10 text-center text-sm text-purple-100/60">
                        Recent trade data is temporarily unavailable.
                    </div>
                )}
            </section>
        </section>
    )
}
export default LiveDataWrapper
