'use client'
import React, {useEffect, useRef, useState, useTransition} from 'react'
import {getCandlestickConfig, getChartConfig, PERIOD_BUTTONS, PERIOD_CONFIG} from "@/constants";
import {CandlestickSeries, createChart, IChartApi, ISeriesApi, OhlcData} from "lightweight-charts";
import {fetcher} from "@/lib/Coingecko.actions";
import {convertOHLCData} from "@/lib/utils";

const CandleStickChart = ({
    children,
    data,
    coinId,
    height=360,
    initialPeriod = 'daily',
    }:CandlestickChartProps) => {

    const chartContainerRef = useRef<HTMLDivElement | null>(null);
    const chartRef = useRef<IChartApi|null>(null);
    const candleSeriesRef = useRef<ISeriesApi<"Candlestick">|null>(null);


    const [Period, setPeriod] = useState(initialPeriod)
    const [ohlcData,setOhlcdata] = useState<OHLCData[]>(data ?? [])
    const [ispending, starttransition] = useTransition()

    const fetchOHLCData = async (selectedPerioid:Period) => {
        try{
            const {days,interval} = PERIOD_CONFIG[selectedPerioid];
            const newdata = await fetcher<OHLCData[]>(`coins/${coinId}/ohlc`, {
                vs_currency: 'usd',
                days,
                interval,
                precision: 'full',
            })
            setOhlcdata(newdata??[]);
        }catch(error){
            console.error("failed to fetch ohlc data", error);
        }

    }

    const handleperiodchange=(newPeriod:Period) => {
        if(newPeriod === Period) {
            return;
        }
        // 更新区间
        starttransition( async ()=>{
            setPeriod(newPeriod);
            await fetchOHLCData(newPeriod)
        })
    }

    useEffect(() => {
        const container = chartContainerRef.current;
        if(!container) return;
        const showTime =['daily','weekly','monthly'].includes(Period);//判断当前区间是否显示时间轴
        const chart = createChart(container,{
            ...getChartConfig(height,showTime),
            width :container.clientWidth,
        })
        const series = chart.addSeries(CandlestickSeries,getCandlestickConfig());

        const convertedToSeconds = ohlcData.map(
            (item)=>
                [Math.floor(item[0]/1000),item[1],item[2],item[3],item[4]] as OHLCData
        );
        series.setData(convertOHLCData(convertedToSeconds));
        chart.timeScale().fitContent();

        chartRef.current = chart;
        candleSeriesRef.current = series;

        const observer = new ResizeObserver((entries) => {
            if(!entries.length) return;
            chart.applyOptions({width:entries[0].contentRect.width})
        })
        observer.observe(container);
        return () => {
            observer.disconnect();
            chart.remove();
            chartRef.current = null;
            candleSeriesRef.current = null;
        }
    },[height,Period])

    useEffect(() => {
        if(!candleSeriesRef.current) return;//蜡烛图还未初始化

        const convertedToSeconds = ohlcData.map(
            (item)=>
            [Math.floor(item[0]/1000),item[1],item[2],item[3],item[4]] as OHLCData
        );

        const converted = convertOHLCData(convertedToSeconds);
        candleSeriesRef.current.setData(converted);
        chartRef.current?.timeScale().fitContent();
    }, [ohlcData,Period]);

    return (
        <div id="candlestick-chart">
            <div className="chart-header">
                <div className="flex-1">{children}</div>
                <div className="button-group">
                    <span className="text-sm mx-2 font-medium
                    text-purple-100/50">Period:</span>
                    {PERIOD_BUTTONS.map(({value,label})=>(
                        <button key={value} className={Period===value?"config-button-active":"config-button"}
                                onClick={()=>handleperiodchange(value)}
                                disabled={ispending}>
                            {label}
                        </button>
                    ))}

                </div>
            </div>
            <div ref={chartContainerRef} className="chart" />
        </div>
    );
};
export default CandleStickChart
