/*import { NextRequest, NextResponse } from "next/server";
import { fetcher } from "@/lib/Coingecko.actions";

const SUPPORTED_CURRENCIES = new Set(["usd", "eur", "cny", "jpy", "gbp"]);

type RouteContext = {
    params: Promise<{ id: string }>;
};

export async function GET(request: NextRequest, { params }: RouteContext) {
    const { id } = await params;
    const currency = request.nextUrl.searchParams.get("currency") ?? "usd";

    if (!/^[a-z0-9-]{1,80}$/i.test(id)) {
        return NextResponse.json({ error: "Invalid coin id." }, { status: 400 });
    }

    if (!SUPPORTED_CURRENCIES.has(currency)) {
        return NextResponse.json(
            { error: "Unsupported currency." },
            { status: 400 },
        );
    }

    try {
        const coin = await fetcher<CoinDetailsData>(
            `coins/${id}`,
            {
                localization: "false",
                tickers: "false",
                community_data: "false",
                developer_data: "false",
                sparkline: "false",
            },
            60,
        );

        const price = coin.market_data.current_price[currency];
        // @ts-ignore
        const marketCap = coin.market_data.market_cap[currency];

        return NextResponse.json({
            id: coin.id,
            name: coin.name,
            symbol: coin.symbol.toUpperCase(),
            currency: currency.toUpperCase(),
            price,
            marketCap,
            volume24h: coin.market_data.total_volume[currency],
            marketCapRank: coin.market_cap_rank,
            change24h:
                currency === "usd"
                    ? coin.market_data.price_change_percentage_24h_in_currency.usd
                    : undefined,
            updatedAt: new Date().toISOString(),
        });
    } catch (error) {
        console.error(`[agent/coins/${id}] snapshot failed`, error);

        return NextResponse.json(
            { error: "Market data is temporarily unavailable." },
            { status: 502 },
        );
    }
}*/