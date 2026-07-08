'use client';
import Link from "next/link";
import Image from "next/image";
import {usePathname} from "next/navigation";
import {cn} from "@/lib/utils";


const Header = () => {
    const pathname = usePathname();

    return (
        <header>
            <div className="main-container inner">
                <Link href="/">
                    <Image src="logo.svg"
                           alt = "CoinPulse logo" width={132}
                           height={40}/>
                </Link>
                <nav>
                    <Link href="/" className={cn('nav-link' , {
                        'is-active': pathname === '/',
                        'is-home':true,//判断逻辑：如果当前页面正好是首页 /，表达式结果为 true，就追加 is-active 激活样式
                        })}>Home</Link>

                    <p>Search Model</p>

                    <Link href="/coins" className={cn('nav-link' , {
                        'is-active': pathname === '/coins',
                    })}>All Coins</Link>
                </nav>
            </div>
        </header>
    )
}
export default Header
