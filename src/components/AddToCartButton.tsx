'use client'

import { ShoppingCart, Check } from '@phosphor-icons/react'
import { useCart } from '@/lib/CartContext'
import { useState } from 'react'

export default function AddToCartButton({
    product,
}: {
    product: { id: number; name: string; price: number; image: string }
}) {
    const { addItem } = useCart()
    const [added, setAdded] = useState(false)

    const handleAdd = () => {
        addItem(product)
        setAdded(true)
        setTimeout(() => setAdded(false), 1500)
    }

    return (
        <button
            onClick={handleAdd}
            className={`w-full inline-flex justify-center items-center gap-2 rounded-full px-4 py-4 text-base font-bold shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 ${added
                    ? 'bg-green-500 text-white focus:ring-green-500'
                    : 'bg-pink-500 text-white hover:bg-pink-600 hover:shadow-lg focus:ring-pink-500'
                }`}
        >
            {added ? (
                <>
                    <Check size={22} weight="bold" />
                    Ditambahkan!
                </>
            ) : (
                <>
                    <ShoppingCart size={22} weight="fill" />
                    Tambah ke Keranjang
                </>
            )}
        </button>
    )
}
