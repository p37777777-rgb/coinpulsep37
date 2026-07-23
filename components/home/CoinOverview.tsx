import React from 'react'
import {fetcher} from "@/lib/Coingecko.actions";
import {formatCurrency} from "@/lib/utils";

const CoinOverview = async () => {
    let coin: CoinDetailsData | null = null;
try {
    coin = await fetcher<CoinDetailsData>
    (
        'coins/bitcoin', {
            dex_pair_format:'symbol'
    });
  } catch (err) {
    console.error('[CoinOverview] Failed to fetch:', err);
  }
    return (
        <div id="coin-overview">
            <div className="header pt-2">
                {/* 修复：用条件渲染替代直接访问 coin.xxx
                            coin 为 null 时（API 不可用）显示降级提示，不再崩溃 */}
                {coin ? (
                    <>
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
                    </>
                ) : (
                    // API 不可用时的降级 UI
                    <p className="text-muted-foreground text-sm">数据加载失败，请检查网络连接。</p>
                )}
            </div>
        </div>
    )
}
export default CoinOverview
