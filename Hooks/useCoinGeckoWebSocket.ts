/*import {useEffect, useRef, useState} from "react";
const WS_BASE = `${process.env.NEXT_PUBLIC_COINGECKO_WEBSOCKET_URL}?x-cg-demo-api-key=${process.env.NEXT_PUBLIC_API_KEY}`;

export useCoinGeckoWebSocket = ({
                                    coinId,
                                    poolId,
                                    liveInterval}:useCoinGeckoWebSocketProps):UseCoinGeckoWebSocketReturn=>{
    const wsRef = useRef<WebSocket | null>(null);
    const subscribed = useRef(<Set<string>>new Set());

    const [Price, setPrice] = useState<ExtendedPriceData|null>(null);
    const [trade, setTrade] = useState<Trade[]>([]);
    const [ohlcv, setOhlcv] = useState<OHLCData|null>(null);

    const [isWsReady, setIsWsReady] = useState<boolean>(false);
    useEffect(()=>{

    },[])
}*/