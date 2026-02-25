'use client'

import Link from 'next/link'
import { ShoppingCart } from '@phosphor-icons/react'
import { useCart } from '@/lib/CartContext'

export default function FloatingCartButton() {
    const { totalItems } = useCart()

    if (totalItems === 0) return null

    return (
        <Link
            href="/cart"
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-pink-500 text-white px-5 py-3.5 rounded-full shadow-lg hover:bg-pink-600 hover:shadow-xl transition-all active:scale-95"
        >
            <ShoppingCart size={22} weight="fill" />
            <span className="text-sm font-bold">{totalItems} item</span>
        </Link>
    )
}
