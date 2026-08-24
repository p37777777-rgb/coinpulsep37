'use client';
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import SearchModal from "@/components/ui/searchModal";

// 修复：原文件以 GBK 编码保存，注释中文在 UTF-8 环境下显示为乱码
// 已将文件统一改为 UTF-8 编码，并清理乱码注释

const Header = () => {
    // usePathname 获取当前路由路径，用于高亮当前激活的导航链接
    const pathname = usePathname();

    return (
        <header>
            <div className="main-container inner">
                <Link href="/">
                    <span className="brand-lockup">
                        <span className="brand-mark">
                            <Image src="/CoinSiteLOGO.png" alt="" width={122} height={30} />
                        </span>
                        <span className="brand-name">CoinSite</span>
                    </span>
                </Link>
                <nav>
                    {/* 首页链接：当前路径为 / 时追加 is-active 激活样式 */}
                    <Link
                        href="/"
                        className={cn('nav-link', {
                            'is-active': pathname === '/',
                            'is-home': true, // 首页链接始终带 is-home 样式
                        })}
                    >
                        首页
                    </Link>

                    <SearchModal />

                    {/* 全部币种链接：当前路径为 /coins 时追加 is-active 激活样式 */}
                    <Link
                        href="/coins"
                        className={cn('nav-link', {
                            'is-active': pathname === '/coins',
                        })}
                    >
                        全部币种
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;
