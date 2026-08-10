import React from 'react'
import {fetcher} from "@/lib/Coingecko.actions";
import DataTable from "@/components/ui/DataTable";
import {cn, formatCurrency, formatPercentage} from "@/lib/utils";
import {TrendingDown, TrendingUp} from "lucide-react";

const Categories = async () =>{
    const categories = await fetcher<Category[]>('coins/categories', {})

    /*
    interface DataTableColumn<T> {
        header: React.ReactNode;             // 列头显示什么
        cell: (row: T, index: number) => React.ReactNode;  // 每行单元格渲染函数
        headClassName?: string;              // 可选：列头样式
    }
    */
    //从平台拿一列的数据来渲染
    const columns:DataTableColumn<Category>[]=[
        //名字
        {
            header:'Category',
            cellClassName:'category-cell',
            cell:(category)=> category.name},
        //币种
        {
            header:'Top Gainers',
            cellClassName:'top-gainers-cell',
            cell:(category)=>
                category.top_3_coins.map((coin)=>(
                    <img src={coin} alt={coin} key={coin}  width={28} height={28}/>
                )),
        },
        {
            header:'24h Change',
            cellClassName:'change-header-cell',
            cell: (category) => {
                const isTrendingUp = category.market_cap_change_24h > 0;
                return (
                    <div className={cn( 'change-cell000', isTrendingUp ? 'text-green-500' : 'text-red-500')}>
                        <p className="flex items-center">
                            {isTrendingUp ? (
                                <TrendingUp width={20} height={20} />
                            ) : (
                                <TrendingDown width={20} height={20} />
                            )}
                            {formatPercentage(category.market_cap_change_24h)}
                        </p>
                    </div>
                );
            },
        },
        {
            header:'Market Cap',
            cellClassName:'market-cap-cell',
            cell:(category)=>formatCurrency(category.market_cap),
        },
        {
            header:'24h Volume',
            cellClassName:'volume-cell',
            cell:(category)=>formatCurrency(category.volume_24h),
        }
    ];
    return (
        <div id="categories" className="custom-scrollbar">
            <h4>Top Categories</h4>
            <DataTable
                columns = {columns}
                data = {categories?.slice(0,10)}
                rowKey = {(_,index)=>index}
                tableClassName="mt-3"
            />
        </div>
    )
}
export default Categories