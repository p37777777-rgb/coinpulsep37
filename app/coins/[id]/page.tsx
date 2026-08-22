import CandleStickChart from "@/components/ui/CandleStickChart";
import {fetcher, getPools} from "@/lib/Coingecko.actions";
import { formatCurrency, formatPercentage } from "@/lib/utils";
import { notFound } from "next/navigation";
import { ArrowUpRight, ExternalLink, Globe2, ShieldCheck } from "lucide-react";
import Link from "next/link";
import LiveDataWrapper from "@/components/ui/LiveDataWrapper";
import Converter from "@/components/ui/converter";

type CoinDetailsPageProps = {
    params: Promise<{ id: string }>;
};

const page = async ({params}:NextPageProps)=>{
    const {id} = await params;

    const [coinData,coinOHLCData] = await Promise.all([
        fetcher<CoinDetailsData>(`/coins/${id}`,{
            dex_pair_format:'contract_address',}),
        fetcher<OHLCData[]>(`/coins/${id}/ohlc`, {
            vs_currency:'usd',
            days:1,
            precision:'full'
        })
    ])
    //独立调用
    /*
    const coindata = await fetcher<CoinDetailsData>(`/coins/${id}`,{
        dex_pair_format:'contract_address',})
    const coinOHLCData = await fetcher<OHLCData[]>(`/coins/${id}/ohlc`, {
        vs_currency:'USD',
        days:1,
        interval:'houly',
        precision:'full'
        });*/

    const coinDetails = [
        {
            label:"市值",
            value:formatCurrency(coinData.market_data.market_cap.usd)
        },
        {
            label:"市值排名",
            value:`# ${coinData.market_cap_rank}`
        },
        {
            label:"总成交量",
            value:formatCurrency(coinData.market_data.total_volume.usd),
        },
        {
            label:"官方网站",
            value:"-",
            link:coinData.links.homepage[0],
            linkText:'主页'
        },
        {
            label:"区块浏览器",
            value:"-",
            link:coinData.links.blockchain_site[0],
            linkText:'浏览器'
        },
        {
            label:"社区",
            value:"-",
            link:coinData.links.subreddit_url,
            linkText:'社区'
        }
    ]

    const platform = coinData.asset_platform_id
        ?coinData.detail_platforms?.[coinData.asset_platform_id]
        :null

    const network = platform?.geckoterminal_url.split('/')[3]||null;
    const contractAddress = platform?.contract_address;
    const pool = await getPools(id, network,contractAddress);

    return <main id = "coin-details-page">
        <section className="primary">
            <LiveDataWrapper coinId = {id} poolId = {pool.id} coin = {coinData} coinOHLCData = {coinOHLCData}>
                <h4>交易所列表</h4>
            </LiveDataWrapper>
        </section>

        <section className="secondary">
            <Converter
                symbol={coinData.symbol}
                icon={coinData.image.small}
                priceList = {coinData.market_data.current_price}
            />

            <div className="details">
                <h4>币种详情</h4>
                <ul className="details-grid">
                    {coinDetails.map(({label, value, link, linkText},index)=>(
                        <li key={index}>
                            <p className={label}>{label}</p>
                            {link?(
                                <div className="link">
                                    <Link href={link} target="_blank">
                                        {linkText || label}
                                    </Link>
                                    <ArrowUpRight size={16} />
                                </div>
                            ):(
                                <p className="text-base font-medium">
                                    {value}
                                </p>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    </main>

}
/*
const stripHtml = (value: string | undefined) =>
    value?.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim() ||
    "No description is available for this coin.";

const CoinDetailsPage = async ({ params }: CoinDetailsPageProps) => {
    const { id } = await params;
    let coin: CoinDetailsData;
    let ohlc: OHLCData[];

    try {
        [coin, ohlc] = await Promise.all([
            fetcher<CoinDetailsData>(`coins/${id}`, {
                localization: false,
                market_data: true,
                tickers: true,
                community_data: false,
                developer_data: false,
                sparkline: false,
            }),
            fetcher<OHLCData[]>(`coins/${id}/ohlc`, {
                vs_currency: "usd",
                days: 1,
                precision: "full",
            }),
        ]);
    } catch (error) {
        console.error(`[CoinDetailsPage] Failed to fetch ${id}:`, error);
        notFound();
    }

    const change24h = coin.market_data.price_change_percentage_24h_in_currency.usd;
    const homepage = coin.links.homepage?.find(Boolean);
    const explorer = coin.links.blockchain_site?.find(Boolean);

    return (
        <main id="coin-details-page">
            <section className="primary">
                <div className="coin-detail-header">
                    <div className="coin-identity">
                        <img src={coin.image.large} alt={coin.name} width={64} height={64} />
                        <div>
                        <p className="coin-detail-name">
                            {coin.name} <span>({coin.symbol.toUpperCase()})</span>
                        </p>
                        <div className="coin-detail-price-row">
                            <h1>{formatCurrency(coin.market_data.current_price.usd)}</h1>
                            <span className={change24h >= 0 ? "change-positive" : "change-negative"}>
                                {change24h >= 0 ? "+" : ""}{formatPercentage(change24h)}
                            </span>
                        </div>
                        </div>
                    </div>
                    <span className="coin-rank"><ShieldCheck size={15} /> Rank #{coin.market_cap_rank}</span>
                </div>

                <div className="chart-shell">
                    {ohlc.length > 0 ? (
                        <CandleStickChart data={ohlc} coinId={coin.id} />
                    ) : (
                        <div className="chart-empty">
                            <p>Chart data is temporarily unavailable.</p>
                            <span>Try switching periods again in a moment.</span>
                        </div>
                    )}
                </div>

                <section className="details">
                    <h4>关于 {coin.name}</h4>
                    <p className="coin-description">{stripHtml(coin.description?.en)}</p>
                    <div className="coin-links">
                        {homepage && <a className="coin-link" href={homepage} target="_blank" rel="noreferrer"><Globe2 size={15} /><span>官方网站</span><ArrowUpRight size={13} /></a>}
                        {explorer && <a className="coin-link" href={explorer} target="_blank" rel="noreferrer"><ExternalLink size={15} /><span>区块浏览器</span><ArrowUpRight size={13} /></a>}
                        {coin.links.subreddit_url && <a className="coin-link" href={coin.links.subreddit_url} target="_blank" rel="noreferrer"><ExternalLink size={15} /><span>社区</span><ArrowUpRight size={13} /></a>}
                    </div>
                </section>
            </section>

            <section className="secondary">
                <section className="details">
                    <h4>市场统计</h4>
                    <ul className="details-grid">
                        <li><span className="label">市值</span><strong>{formatCurrency(coin.market_data.market_cap.usd)}</strong></li>
                        <li><span className="label">24小时成交量</span><strong>{formatCurrency(coin.market_data.total_volume.usd)}</strong></li>
                        <li><span className="label">市值排名</span><strong>#{coin.market_cap_rank}</strong></li>
                        <li><span className="label">24小时涨跌</span><strong className={change24h >= 0 ? "change-positive" : "change-negative"}>{formatPercentage(change24h)}</strong></li>
                    </ul>
                </section>

                <section className="exchange-section">
                    <h4>热门市场</h4>
                    <div className="exchange-table custom-scrollbar">
                        <table className="w-full text-sm">
                            <thead><tr><th>交易所</th><th>交易对</th><th>价格</th></tr></thead>
                            <tbody>
                                {coin.tickers.slice(0, 8).map((ticker, index) => (
                                    <tr key={`${ticker.market.name}-${ticker.base}-${ticker.target}-${index}`}>
                                        <td className="exchange-name">{ticker.market.name}</td>
                                        <td className="market-pair">{ticker.base}/{ticker.target}</td>
                                        <td className="market-price">{formatCurrency(ticker.converted_last.usd)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </section>
        </main>
    );
};
*/
//export default CoinDetailsPage;
export  default page;
