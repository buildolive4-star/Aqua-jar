import React from 'react';
import { ArrowRight, Clock, Droplets } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/mockData';
import { APP_IMAGES } from '../data/images';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';

export const CategoriesScreen: React.FC = () => {
  const { navigate } = useApp();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Product Categories
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Browse all 7 drinking water formats — from 20L home dispenser jars to Himalayan glass editions.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('products', { categoryId: 'all', search: '' })}
          className="h-11 px-5 rounded-xl bg-[#E8F8FF] text-[#0878D1] text-xs font-semibold hover:bg-[#d8f3ff] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Browse All Products
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {PRODUCT_CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => navigate('products', { categoryId: category.id, search: '' })}
            className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden text-left hover:border-[#0878D1] hover:shadow-md hover:shadow-slate-200/50 transition-all flex flex-col cursor-pointer"
          >
            <div className="aspect-[16/10] bg-[#F6FAFD] overflow-hidden relative">
              <SafeImage
                src={APP_IMAGES[category.imageKey]}
                alt={category.name}
                fallbackLabel={category.name}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>

            <div className="p-5 flex-1 flex flex-col">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="font-medium text-[#0878D1]">{category.volumeLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {category.eta}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{category.productCount} options</span>
              </div>

              <h2 className="font-display text-lg font-bold text-slate-900 mt-1.5 group-hover:text-[#0878D1] transition-colors">
                {category.name}
              </h2>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                {category.description}
              </p>

              <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100 mt-4">
                <span className="text-sm font-bold text-slate-900 tabular-nums">
                  Starts at ₹{category.startingPrice}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0878D1]">
                  Explore
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Hygiene Standard Note */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="w-10 h-10 rounded-xl bg-[#E8F8FF] text-[#0878D1] flex items-center justify-center shrink-0">
            <Droplets className="w-5 h-5" />
          </span>
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900">
              Need recurring 20L jar deliveries for home or office?
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Switch any 20L or 10L jar to a Daily, Alternate Day, Weekly, or Monthly plan and save 8%.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate('subscriptions')}
          className="h-11 px-5 rounded-xl bg-[#0878D1] text-white text-xs font-semibold hover:bg-[#0663AE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          View Plans
        </button>
      </div>
    </div>
  );
};
