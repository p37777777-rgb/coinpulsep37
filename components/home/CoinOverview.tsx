import React from 'react'
import {fetcher} from "@/lib/Coingecko.actions";
import {formatCurrency} from "@/lib/utils";
import {CoinOverviewFallback} from "@/components/home/fallback";
import CandleStickChart from "@/components/ui/CandleStickChart";

const CoinOverview = async () => {

    try {
        const [coin, coinOHLCData] = await Promise.all([
            await fetcher<CoinDetailsData>('coins/bitcoin', {
                dex_pair_format: 'symbol',
            }),
            await fetcher<OHLCData[]>('coins/bitcoin/ohlc', {
                vs_currency: 'usd',
                days: 1,
                //interval: 'daily',
                precision: 'full',
            }),
        ]);
        return (
            <div id="coin-overview">
                <CandleStickChart data={coinOHLCData} coinId="bitcoin">
                <div className="header pt-2">
                    <img
                        src={coin.image.large}
                        alt={coin.name}
                        width={56}
                        height={56}
                    />
                    <div className="info">
                        <p>{coin.name}/{coin.symbol.toUpperCase()}</p>
                        <h1>{formatCurrency(coin.market_data.current_price.usd)}</h1>
                    </div>
                </div>
                </CandleStickChart>
            </div>
        );

    } catch (error) {
        console.error('[CoinOverview] Failed to fetch:', error);
        return <CoinOverviewFallback />;
    }




};

export default CoinOverview;