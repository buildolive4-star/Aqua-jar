import React, { useMemo, useState } from 'react';
import { ArrowUpDown, Search, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';

type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'discount' | 'rating';

export const ProductListingScreen: React.FC = () => {
  const { selectedCategoryId, setSelectedCategoryId, searchQuery, setSearchQuery } = useApp();
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [onlyZeroDeposit, setOnlyZeroDeposit] = useState(false);
  const [brandFilter, setBrandFilter] = useState<string>('All');

  const brands = useMemo(() => {
    return ['All', ...Array.from(new Set(PRODUCTS.map((p) => p.brand)))];
  }, []);

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (selectedCategoryId !== 'all') {
      list = list.filter((p) => p.categoryId === selectedCategoryId);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.volume.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (brandFilter !== 'All') {
      list = list.filter((p) => p.brand === brandFilter);
    }

    if (onlyZeroDeposit) {
      list = list.filter((p) => p.jarDeposit === 0);
    }

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'discount':
        list.sort((a, b) => b.discountPercent - a.discountPercent);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        list.sort((a, b) => Number(Boolean(b.isPopular)) - Number(Boolean(a.isPopular)));
    }

    return list;
  }, [selectedCategoryId, searchQuery, brandFilter, onlyZeroDeposit, sortBy]);

  const activeCategoryName =
    selectedCategoryId === 'all'
      ? 'All Water Products'
      : PRODUCT_CATEGORIES.find((c) => c.id === selectedCategoryId)?.name || 'Water Products';

  return (
    <div className="space-y-6">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            {activeCategoryName}
          </h1>
          <p className="text-sm text-slate-500 mt-1 tabular-nums">
            Showing {filteredProducts.length} fresh drinking water product{filteredProducts.length === 1 ? '' : 's'}
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by brand, size or mineral…"
            className="w-full h-11 pl-10 pr-9 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#0878D1]"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        <button
          type="button"
          onClick={() => setSelectedCategoryId('all')}
          className={`h-10 px-4 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            selectedCategoryId === 'all'
              ? 'bg-[#0878D1] text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:border-[#0878D1]'
          }`}
        >
          All Sizes
        </button>
        {PRODUCT_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategoryId(cat.id)}
            className={`h-10 px-4 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              selectedCategoryId === cat.id
                ? 'bg-[#0878D1] text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-[#0878D1]'
            }`}
          >
            {cat.shortName}
          </button>
        ))}
      </div>

      {/* Secondary Filter & Sort Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 mr-1">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Brand:
          </span>
          {brands.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBrandFilter(b)}
              className={`h-8 px-3 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                brandFilter === b
                  ? 'bg-[#E8F8FF] text-[#0878D1] font-semibold'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {b}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setOnlyZeroDeposit(!onlyZeroDeposit)}
            className={`h-8 px-3 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              onlyZeroDeposit
                ? 'bg-[#0878D1] text-white border-[#0878D1]'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            No Jar Deposit
          </button>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
          <label htmlFor="sort-products" className="text-xs text-slate-500">
            Sort:
          </label>
          <select
            id="sort-products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#0878D1]"
          >
            <option value="popular">Most Popular</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="discount">Biggest Discount</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-10 text-center">
          <p className="font-display text-lg font-semibold text-slate-900">
            No water products matched your filter
          </p>
          <p className="text-sm text-slate-500 mt-1">
            Try clearing your brand filter or browsing all sizes.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategoryId('all');
              setBrandFilter('All');
              setOnlyZeroDeposit(false);
              setSearchQuery('');
            }}
            className="mt-4 h-11 px-5 rounded-xl bg-[#0878D1] text-white text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
