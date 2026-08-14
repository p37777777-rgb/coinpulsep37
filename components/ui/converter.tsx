'use client'
import React from "react";
import {Input} from "@/components/ui/input";
import {formatCurrency} from "@/lib/utils";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

const Converter = ({symbol,icon,priceList}:ConverterProps) => {
    const [currency, setCurrency] = React.useState('usd')
    const [amount, setAmount] = React.useState('10')
    const convertedPrice = (parseFloat(amount)||0)*(priceList[currency]||0);

    return (
        <div id="converter">
            <h4>{symbol.toUpperCase()} Converter</h4>
            <div className="panel">
                <div className="input-wrapper">

                    <Input
                        type="number"
                        placeholder="Amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="input"
                    />

                    <div className="coin-info">
                        <img src={icon} alt="symbol" width={20} height={20} />
                        <p>{symbol.toUpperCase()}</p>
                    </div>
                </div>

                <div className="divider">
                    <div className="line"/>
                    <img
                        src="/converter.svg"
                        alt="symbol"
                        width={20}
                        height={20} />
                </div>

                <div className="output-wrapper">
                    <p>{formatCurrency(convertedPrice, 2, currency, false)}</p>

                    <Select
                        value={currency}
                        onValueChange={(value) => setCurrency(value ?? "usd")}>
                        <SelectTrigger className="select-trigger">
                            <SelectValue placeholder="Select" className="select-value">
                                {currency.toUpperCase()}
                            </SelectValue>
                        </SelectTrigger>
                        <SelectContent className="select-content" data-converter>
                            {Object.keys(priceList).map((currencyCode) => (
                                <SelectItem value={currencyCode} key={currencyCode}
                                className="select-item">
                                    {currencyCode.toUpperCase()}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

            </div>
        </div>
    )
}
export default Converter