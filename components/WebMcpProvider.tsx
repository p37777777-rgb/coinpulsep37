"use client";

import { useEffect } from "react";

type ToolResult = {
    content: Array<{ type: "text"; text: string }>;
    structuredContent?: Record<string, unknown>;
};

type WebMcpTool = {
    name: string;
    description: string;
    inputSchema: Record<string, unknown>;
    execute: (input: Record<string, unknown>) => Promise<ToolResult>;
};

type ModelContextApi = {
    registerTool: (tool: WebMcpTool) => Promise<void> | void;
    unregisterTool: (name: string) => Promise<void> | void;
};
//////////
function result(data: Record<string, unknown>): ToolResult {
    return {
        content: [{ type: "text", text: JSON.stringify(data) }],
        structuredContent: data,
    };
}

async function requestJson<T>(url: string): Promise<T> {
    const response = await fetch(url, {
        headers: { Accept: "application/json" },
    });

    const body = await response.json();

    if (!response.ok) {
        throw new Error(body.error ?? "Request failed.");
    }

    return body as T;
}

export default function WebMcpProvider() {
    useEffect(() => {
        const modelContext = (
            document as Document & { modelContext?: ModelContextApi }
        ).modelContext;

        // 普通浏览器没有 WebMCP 时，页面仍完全正常工作。
        if (!modelContext) return;

        let disposed = false;
        const registeredNames: string[] = [];

        const tools: WebMcpTool[] = [
            {
                name: "search_crypto_assets",
                description:
                    "Search CoinSite's supported cryptocurrency assets by name, symbol, or keyword. Use this before requesting a market snapshot when the exact CoinGecko id is unknown.",
                inputSchema: {
                    type: "object",
                    additionalProperties: false,
                    properties: {
                        query: {
                            type: "string",
                            description: "Asset name, ticker symbol, or search phrase.",
                            minLength: 1,
                            maxLength: 80,
                        },
                    },
                    required: ["query"],
                },
                async execute(input) {
                    const query = typeof input.query === "string" ? input.query.trim() : "";

                    if (!query) {
                        return result({ error: "query must be a non-empty string." });
                    }

                    const data = await requestJson<Record<string, unknown>>(
                        `/api/agent/coins?q=${encodeURIComponent(query)}`,
                    );

                    return result(data);
                },
            },
            {
                name: "get_crypto_market_snapshot",
                description:
                    "Get the latest market snapshot for one cryptocurrency: price, market cap, 24-hour volume, rank, and USD 24-hour change. This tool is read-only and does not execute trades.",
                inputSchema: {
                    type: "object",
                    additionalProperties: false,
                    properties: {
                        coinId: {
                            type: "string",
                            description:
                                "CoinGecko id, such as bitcoin, ethereum, or solana.",
                            pattern: "^[a-zA-Z0-9-]{1,80}$",
                        },
                        currency: {
                            type: "string",
                            description: "Quote currency.",
                            enum: ["usd", "eur", "cny", "jpy", "gbp"],
                            default: "usd",
                        },
                    },
                    required: ["coinId"],
                },
                async execute(input) {
                    const coinId = typeof input.coinId === "string" ? input.coinId : "";
                    const currency =
                        typeof input.currency === "string" ? input.currency : "usd";

                    if (!/^[a-zA-Z0-9-]{1,80}$/.test(coinId)) {
                        return result({ error: "coinId is invalid." });
                    }

                    const data = await requestJson<Record<string, unknown>>(
                        `/api/agent/coins/${encodeURIComponent(coinId)}?currency=${encodeURIComponent(currency)}`,
                    );

                    return result(data);
                },
            },
            {
                name: "open_crypto_asset",
                description:
                    "Navigate the current CoinSite tab to the detail page for a cryptocurrency. Use only when viewing the application's detailed chart and conversion interface is useful.",
                inputSchema: {
                    type: "object",
                    additionalProperties: false,
                    properties: {
                        coinId: {
                            type: "string",
                            description: "CoinGecko id to open, such as bitcoin.",
                            pattern: "^[a-zA-Z0-9-]{1,80}$",
                        },
                    },
                    required: ["coinId"],
                },
                async execute(input) {
                    const coinId = typeof input.coinId === "string" ? input.coinId : "";

                    if (!/^[a-zA-Z0-9-]{1,80}$/.test(coinId)) {
                        return result({ error: "coinId is invalid." });
                    }

                    window.location.assign(`/coins/${encodeURIComponent(coinId)}`);

                    return result({
                        opened: true,
                        path: `/coins/${coinId}`,
                    });
                },
            },
        ];

        void (async () => {
            for (const tool of tools) {
                await modelContext.registerTool(tool);
                registeredNames.push(tool.name);

                if (disposed) {
                    await modelContext.unregisterTool(tool.name);
                }
            }
        })();

        return () => {
            disposed = true;

            for (const name of registeredNames) {
                void modelContext.unregisterTool(name);
            }
        };
    }, []);

    return null;
}

