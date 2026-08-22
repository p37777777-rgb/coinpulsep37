'use client';

import { Search, TrendingUp, X } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

type CoinResult = { id: string; name: string; symbol: string; market_cap_rank: number | null; thumb?: string };

const fallbackTrending: CoinResult[] = [
    { id: 'bitcoin', name: 'Bitcoin', symbol: 'btc', market_cap_rank: 1 },
    { id: 'ethereum', name: 'Ethereum', symbol: 'eth', market_cap_rank: 2 },
    { id: 'tether', name: 'Tether', symbol: 'usdt', market_cap_rank: 3 },
    { id: 'binancecoin', name: 'BNB', symbol: 'bnb', market_cap_rank: 4 },
    { id: 'solana', name: 'Solana', symbol: 'sol', market_cap_rank: 5 },
    { id: 'ripple', name: 'XRP', symbol: 'xrp', market_cap_rank: 6 },
];

const normalize = (value: string) => value.toLocaleLowerCase().trim();

const SearchModal = () => {
    const router = useRouter();
    const inputRef = useRef<HTMLInputElement>(null);
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [coins, setCoins] = useState<CoinResult[]>([]);
    const [trending, setTrending] = useState<CoinResult[]>(fallbackTrending);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleQueryChange = (value: string) => {
        setQuery(value);
        if (!value.trim()) {
            setCoins([]);
            setLoading(false);
            setError('');
        }
    };

    const closeModal = useCallback(() => {
        setOpen(false);
        setQuery('');
        setCoins([]);
        setError('');
    }, []);

    const openModal = useCallback(() => setOpen(true), []);

    const gotoCoin = useCallback((coinId: string) => {
        if (!coinId) return;
        closeModal();
        router.push(`/coins/${encodeURIComponent(coinId)}`);
    }, [closeModal, router]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
                event.preventDefault();
                openModal();
            } else if (event.key === 'Escape') {
                closeModal();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [closeModal, openModal]);

    useEffect(() => {
        if (!open) return;
        const timer = window.setTimeout(() => inputRef.current?.focus(), 0);
        return () => window.clearTimeout(timer);
    }, [open]);

    useEffect(() => {
        if (!open) return;
        const controller = new AbortController();
        const loadTrending = async () => {
            try {
                const response = await fetch('/coins/trending', { signal: controller.signal });
                if (!response.ok) return;
                const data = (await response.json()) as { coins?: CoinResult[] };
                if (data.coins?.length) setTrending([...data.coins].sort(() => Math.random() - 0.5).slice(0, 6));
            } catch {
                // Keep local popular coins as a fallback.
            }
        };
        void loadTrending();
        return () => controller.abort();
    }, [open]);

    useEffect(() => {
        const keyword = query.trim();
        if (!open || !keyword) return;

        const controller = new AbortController();
        const timer = window.setTimeout(async () => {
            setLoading(true);
            setError('');
            try {
                const response = await fetch(`/coins/search?q=${encodeURIComponent(keyword)}`, { signal: controller.signal });
                const data = (await response.json()) as { coins?: CoinResult[]; message?: string };
                if (!response.ok) throw new Error(data.message || '搜索暂时不可用');
                setCoins(data.coins ?? []);
            } catch (requestError) {
                if (requestError instanceof DOMException && requestError.name === 'AbortError') return;
                const needle = normalize(keyword);
                const localMatches = trending.filter((coin) => [coin.id, coin.name, coin.symbol].some((field) => normalize(field).includes(needle)));
                setCoins(localMatches);
                setError(localMatches.length ? '' : '没有找到匹配的货币');
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }, 180);
        return () => {
            window.clearTimeout(timer);
            controller.abort();
        };
    }, [open, query, trending]);

    const visibleCoins = useMemo(() => (query.trim() ? coins : trending), [coins, query, trending]);

    return (
        <div id="search-modal">
            <button type="button" className="trigger" onClick={openModal} aria-label="搜索货币">
                <Search size={17} aria-hidden="true" /><span>搜索</span><kbd className="kbd">Ctrl K</kbd>
            </button>
            {open && (
                <div className="search-overlay" role="presentation" onMouseDown={closeModal}>
                    <div className="dialog" role="dialog" aria-modal="true" aria-label="搜索货币" onMouseDown={(event) => event.stopPropagation()}>
                        <div className="search-header">
                            <Search size={18} aria-hidden="true" />
                            <input ref={inputRef} value={query} onChange={(event) => handleQueryChange(event.target.value)} placeholder="搜索货币名称或符号..." aria-label="搜索货币名称或符号" autoComplete="off" />
                            <button type="button" className="close-button" onClick={closeModal} aria-label="关闭搜索"><X size={18} aria-hidden="true" /></button>
                        </div>
                        <div className="search-results" role="listbox" aria-label="货币搜索结果">
                            <div className="search-heading"><TrendingUp size={15} aria-hidden="true" /><span>{query.trim() ? '搜索结果' : '热门货币'}</span>{loading && <span className="search-status">搜索中...</span>}</div>
                            {visibleCoins.length ? visibleCoins.map((coin) => (
                                <button type="button" className="search-item" role="option" aria-selected="false" key={coin.id} onClick={() => gotoCoin(coin.id)}>
                                    {coin.thumb ? <Image src={coin.thumb} alt="" width={36} height={36} unoptimized /> : <span className="coin-placeholder" />}
                                    <span className="coin-info"><strong>{coin.name}</strong><span className="coin-symbol">{coin.symbol.toUpperCase()}</span></span>
                                    <span className="coin-rank">{coin.market_cap_rank ? `#${coin.market_cap_rank}` : '—'}</span>
                                </button>
                            )) : <p className="empty">{error || (loading ? '正在查找...' : '输入名称、符号或关键词开始搜索')}</p>}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SearchModal;
