'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Star, CheckCircle } from '@phosphor-icons/react'
import type { Product } from '@/lib/types'

function formatRupiah(number: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(number)
}

export default function ProductCard({
    product,
    index,
}: {
    product: Product
    index: number
}) {
    const isReady = product.po?.toLowerCase().includes('ready')

    return (
        <Link
            href={`/product/${product.id}`}
            className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 fade-in"
            style={{ animationDelay: `${index * 60}ms` }}
        >
            <div className="relative w-full aspect-[4/5] overflow-hidden bg-pink-50">
                {/* Badges */}
                <div className="absolute top-2 left-2 z-10 flex flex-col gap-1.5">
                    {product.isBestSeller && (
                        <div className="bg-pink-500 text-white text-[10px] md:text-xs font-bold px-2 py-0.5 md:px-2.5 md:py-1 rounded-full shadow-sm flex items-center gap-1">
                            <Star size={12} weight="fill" />
                            Best Seller
                        </div>
                    )}
                    {isReady && (
                        <div className="bg-green-500 text-white text-[10px] md:text-xs font-bold px-2 py-0.5 md:px-2.5 md:py-1 rounded-full shadow-sm flex items-center gap-1">
                            <CheckCircle size={12} weight="fill" />
                            Ready
                        </div>
                    )}
                </div>

                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </div>

            <div className="p-3 flex-grow flex flex-col">
                <h3 className="text-sm md:text-base font-bold text-text-main line-clamp-2 leading-snug mb-1 group-hover:text-pink-500 transition-colors">
                    {product.name}
                </h3>
                <p className="text-sm md:text-base font-bold text-pink-500 mt-auto">
                    {formatRupiah(product.price)}
                </p>
            </div>
        </Link>
    )
}
