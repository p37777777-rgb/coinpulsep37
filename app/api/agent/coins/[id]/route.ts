import { NextRequest, NextResponse } from "next/server";
import { fetcher } from "@/lib/Coingecko.actions";

const SUPPORTED_CURRENCIES = new Set(["usd", "eur", "cny", "jpy", "gbp"]);

type RouteContext = {
    params: Promise<{ id: string }>;//Promise<返回值类型>
};

export async function GET(request:NextRequest, {params}:RouteContext) {
    const {id} = await params;
    const currency = request.nextUrl.searchParams.get("currency") ?? "usd";

    /*
    * ^：必须从字符串开头匹配 [a-z0-9-]：
    * 只允许小写字母、数字、连字符 -
    * - {1,80}：长度必须在 1 到 80 个字符之间
    * $：必须匹配到字符串结尾
    * i：忽略大小写，所以大写字母也允许
    */
    if (!/^[a-z0-9-]{1,80}$/i.test(id)) {
        return NextResponse.json({ error: "Invalid coin id." }, { status: 400 });
    }

    if(!SUPPORTED_CURRENCIES.has(currency)) {
        return NextResponse.json(
            { error: "Invalid coin id." },
            { status: 400 },
        );
    }

    try{
        const coin = await fetcher<CoinDetailsData>(
            `coins/${id}`,
            {
                localization:"false",
                tickers:"false",
                coimmunity_data:"false",
                deceloper_data:"false",
                sparkline:"false",
            },
            60,
        );

        const price = coin.market_data.current_price[currency];
        const marketCap = coin.market_data.market_cap.usd;

        return NextResponse.json({
            id: coin.id,
            name: coin.name,
            symbol: coin.symbol.toUpperCase(),
            currency: currency.toUpperCase(),
            price,
            marketCap,
            volumn24h:coin.market_data.total_volume.usd,
            marketCapRank:coin.market_cap_rank,
            change24h:
                currency === "usd"
                    ?coin.market_data.price_change_percentage_24h_in_currency.usd
                    :undefined,
            updatedAt: new Date().toISOString(),
        })

    }catch (error) {
        console.error(`[agent/coins/${id}] snapshot failed`, error);

        return NextResponse.json(
            { error: "Market data is temporarily unavailable." },
            { status: 502 },
        );
    }
}