import { fetcher } from '@/lib/Coingecko.actions';
import { NextResponse } from 'next/server';

type TrendingCoinResponse = {
    coins?: Array<{
        item: {
            id: string;
            name: string;
            symbol: string;
            market_cap_rank: number | null;
            thumb?: string;
        };
    }>;
};

export async function GET() {
    try {
        const data = await fetcher<TrendingCoinResponse>('search/trending', {}, 300);
        return NextResponse.json({ coins: (data.coins ?? []).slice(0, 12).map(({ item }) => item) });
    } catch {
        return NextResponse.json({ coins: [] });
    }
}
