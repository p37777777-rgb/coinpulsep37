import React from 'react';
import DataTable from '@/components/ui/DataTable';

/** Skeleton placeholder while CoinOverview loads. */
export const CoinOverviewFallback = () => {
  return (
    <div id="coin-overview-fallback">
      <div className="header pt-2">
        <div className="header-image skeleton animate-pulse" />
        <div className="info">
          <div className="header-line-sm skeleton animate-pulse" />
          <div className="header-line-lg skeleton animate-pulse" />
        </div>
      </div>

      <div className="period-button-skeleton skeleton animate-pulse" />

      <div className="chart">
        <div className="chart-skeleton skeleton animate-pulse" />
      </div>
    </div>
  );
};

/** Skeleton placeholder while TrendingCoins loads, using DataTable layout. */
export const TrendingCoinsFallback = () => {
  const skeletonData = Array.from({ length: 6 }, (_, i) => ({ id: i }));

  const columns: DataTableColumn<{ id: number }>[] = [
    {
      header: '名称',
      cellClassName: 'name-cell',
      cell: () => (
        <div className="name-link">
          <div className="name-image skeleton animate-pulse" />
          <div className="name-line skeleton animate-pulse" />
        </div>
      ),
    },
    {
      header: '24小时涨跌',
      cellClassName: 'change-cell',
      cell: () => (
        <div className="price-change">
          <div className="change-line skeleton animate-pulse" />
          <div className="change-icon skeleton animate-pulse" />
        </div>
      ),
    },
    {
      header: '价格',
      cellClassName: 'price-cell',
      cell: () => (
        <div className="price-line skeleton animate-pulse" />
      ),
    },
  ];

  return (
    <div id="trending-coins-fallback">
      <h4>热门币种</h4>
      <DataTable
        data={skeletonData}
        columns={columns}
        rowKey={(row) => row.id}
        tableClassName="trending-coins-table"
      />
    </div>
  );
};


/** Skeleton placeholder while Categories loads, using DataTable layout. */
export const CategoriesFallback = () => {
  const skeletonData = Array.from({ length: 10 }, (_, i) => ({ id: i }));

  const columns: DataTableColumn<{ id: number }>[] = [
    {
      header: '分类',
      cellClassName: 'category-cell',
      cell: () => <div className="category-skeleton skeleton animate-pulse" />,
    },
    {
      header: '热门币种',
      cellClassName: 'top-gainers-cell',
      cell: () => (
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <div key={i} className="coin-skeleton skeleton animate-pulse" />
          ))}
        </div>
      ),
    },
    {
      header: '24小时涨跌',
      cellClassName: 'change-header-cell',
      cell: () => (
        <div className="change-cell">
          <div className="change-icon skeleton animate-pulse" />
          <div className="value-skeleton-sm skeleton animate-pulse" />
        </div>
      ),
    },
    {
      header: '市值',
      cellClassName: 'market-cap-cell',
      cell: () => <div className="value-skeleton-md skeleton animate-pulse" />,
    },
    {
      header: '24小时成交量',
      cellClassName: 'volume-cell',
      cell: () => <div className="value-skeleton-lg skeleton animate-pulse" />,
    },
  ];

  return (
    <div id="categories-fallback" className="custom-scrollbar">
      <h4>热门分类</h4>
      <DataTable
        data={skeletonData}
        columns={columns}
        rowKey={(row) => row.id}
        tableClassName="mt-3"
      />
    </div>
  );
};
