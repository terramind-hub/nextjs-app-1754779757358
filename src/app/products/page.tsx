import { Suspense } from 'react';
import type { Metadata } from 'next';
import ProductGrid from '@/components/ProductGrid';
import ProductFilters from '@/components/ProductFilters';

export const metadata: Metadata = {
  title: 'Products - Shop All Items',
  description: 'Browse our complete collection of products with advanced filtering and search capabilities.',
};

interface ProductsPageProps {
  searchParams: {
    search?: string;
    category?: string;
    minPrice?: string;
    maxPrice?: string;
    sortBy?: string;
    page?: string;
  };
}

function ProductsLoading() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Skeleton */}
        <div className="lg:w-64 space-y-6">
          <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-6 bg-gray-200 rounded animate-pulse"></div>
            ))}
          </div>
        </div>
        
        {/* Products Grid Skeleton */}
        <div className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="space-y-4">
                <div className="aspect-square bg-gray-200 rounded-lg animate-pulse"></div>
                <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                <div className="h-6 bg-gray-200 rounded animate-pulse w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  const {
    search = '',
    category = '',
    minPrice = '',
    maxPrice = '',
    sortBy = 'name',
    page = '1'
  } = searchParams;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            All Products
          </h1>
          <p className="text-gray-600">
            Discover our complete collection of premium products
          </p>
        </div>

        {/* Search Results Info */}
        {search && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-blue-800">
              Showing results for: <span className="font-semibold">"{search}"</span>
            </p>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 shrink-0">
            <div className="sticky top-4">
              <Suspense fallback={
                <div className="space-y-6">
                  <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
                  <div className="space-y-4">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="h-6 bg-gray-200 rounded animate-pulse"></div>
                    ))}
                  </div>
                </div>
              }>
                <ProductFilters
                  currentCategory={category}
                  currentMinPrice={minPrice}
                  currentMaxPrice={maxPrice}
                  currentSortBy={sortBy}
                />
              </Suspense>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <Suspense fallback={<ProductsLoading />}>
              <ProductGrid
                searchQuery={search}
                category={category}
                minPrice={minPrice ? parseFloat(minPrice) : undefined}
                maxPrice={maxPrice ? parseFloat(maxPrice) : undefined}
                sortBy={sortBy}
                currentPage={parseInt(page)}
              />
            </Suspense>
          </main>
        </div>
      </div>
    </div>
  );
}