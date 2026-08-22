import {fetcher} from "@/lib/Coingecko.actions";
import {NextRequest, NextResponse} from "next/server";

type coinResult = {
    id:string;
    name: string;
    symbol: string;
    market_cap_rank: number | null;
    thumb:string;
}

export async function GET(request: NextRequest) {
    const query = request.nextUrl.searchParams.get("q")?.trim();

    if (!query) {
        return NextResponse.json({coins:[ ]})
    }

    try{
        const data = await fetcher<{coins:coinResult[]}>(
            "search",
            {query},
            300,
        )

        return NextResponse.json({
            coins: data.coins?.slice(0, 8)??[],
        });
    }catch{
        return NextResponse.json(
            {message:"搜索暂时不可用"},
            {status:500}
        )
    }

}
