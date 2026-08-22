import {NextRequest, NextResponse} from "next/server";
import {fetcher} from "@/lib/Coingecko.actions";
type CoinSearchResult = {//返回值类型
    id: string;
    name: string;
    symbol: string;
    market_cap_rank:number|null;
    thumb:string;//小尺寸ui图标
}

export async function GET(request:NextRequest) {
    const query = request.nextUrl.searchParams.get("q")?.trim();

    if(!query || query.length >80) {
        return NextResponse.json(
            {error: "query 必须在80字符以内."},
            {status:400}
        )
    }

    try {
        const data = await fetcher<{coins:CoinSearchResult[]}>(
            "search",
            {query},
            300
        );

        return NextResponse.json({
            coins: (data.coins ?? []).slice(0,8).map((coin)=>({
                id: coin.id,
                name: coin.name,
                symbol: coin.symbol,
                market_cap_rank: coin.market_cap_rank,
            })),
        });
    }catch(error) {
        console.error("[agent/coins] search failed",error);
        return NextResponse.json(
            {error: "搜索币种暂时不可用"},
            {status: 502}
        );
    }
}