'use client'

import { useState, useMemo } from 'react'
import { MagnifyingGlass, ArrowDown } from '@phosphor-icons/react'
import ProductCard from './ProductCard'
import type { Product } from '@/lib/types'

const PRODUCTS_PER_PAGE = 8

export default function ProductGrid({
    initialProducts,
}: {
    initialProducts: Product[]
}) {
    const [searchTerm, setSearchTerm] = useState('')
    const [currentLimit, setCurrentLimit] = useState(PRODUCTS_PER_PAGE)

    const filteredProducts = useMemo(() => {
        if (!searchTerm) return initialProducts
        return initialProducts.filter((p) =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
    }, [initialProducts, searchTerm])

    const visibleProducts = useMemo(() => {
        if (searchTerm) return filteredProducts
        return filteredProducts.slice(0, currentLimit)
    }, [filteredProducts, currentLimit, searchTerm])

    const hasMore = !searchTerm && filteredProducts.length > currentLimit

    return (
        <>
            {/* Search Bar */}
            <div className="relative max-w-md mx-auto group mb-8">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <MagnifyingGlass
                        size={20}
                        className="text-pink-300 group-focus-within:text-pink-500 transition-colors"
                    />
                </div>
                <input
                    type="text"
                    id="searchInput"
                    className="block w-full pl-11 pr-4 py-3.5 bg-white/70 border border-pink-100 rounded-2xl text-sm placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-pink-300 focus:bg-white focus:border-pink-200 transition-all duration-300 shadow-sm"
                    placeholder="Cari cake atau kue kering..."
                    value={searchTerm}
                    onChange={(e) => {
                        setSearchTerm(e.target.value)
                        setCurrentLimit(PRODUCTS_PER_PAGE)
                    }}
                />
            </div>

            {/* Product Grid */}
            {visibleProducts.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
                    {visibleProducts.map((product, idx) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            index={idx}
                        />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20">
                    <div className="text-5xl mb-4">🧁</div>
                    <h3 className="text-lg font-bold text-text-main">
                        Produk tidak ditemukan
                    </h3>
                    <p className="text-text-muted text-sm mt-1">
                        Coba gunakan kata kunci lain ya~
                    </p>
                </div>
            )}

            {/* Load More */}
            {hasMore && (
                <div className="text-center mt-10">
                    <button
                        onClick={() => setCurrentLimit((prev) => prev + PRODUCTS_PER_PAGE)}
                        className="inline-flex items-center gap-2 px-8 py-3.5 bg-white border border-pink-200 text-sm font-bold text-pink-500 rounded-full hover:bg-pink-50 hover:border-pink-300 transition-all shadow-sm"
                    >
                        <ArrowDown size={16} />
                        Lihat Selengkapnya
                    </button>
                </div>
            )}
        </>
    )
}
