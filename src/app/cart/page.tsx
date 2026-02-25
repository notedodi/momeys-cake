'use client'

import Link from 'next/link'
import Image from 'next/image'
import {
    ArrowLeft,
    Trash,
    Minus,
    Plus,
    WhatsappLogo,
    ShoppingCart,
} from '@phosphor-icons/react'
import { useCart } from '@/lib/CartContext'

function formatRupiah(n: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(n)
}

const STORE_WA_NUMBER = '6281912915084'

export default function CartPage() {
    const { items, removeItem, updateQuantity, clearCart, totalItems, totalPrice } =
        useCart()

    const handleCheckoutWhatsApp = () => {
        if (items.length === 0) return

        let message = `Halo Kak, saya ingin memesan:\n\n`
        items.forEach((item, idx) => {
            message += `${idx + 1}. *${item.name}* x${item.quantity} — ${formatRupiah(item.price * item.quantity)}\n`
        })
        message += `\n*Total: ${formatRupiah(totalPrice)}*`
        message += `\n\nMohon konfirmasinya ya~ 🙏`

        const waLink = `https://wa.me/${STORE_WA_NUMBER}?text=${encodeURIComponent(message)}`
        window.open(waLink, '_blank')
    }

    return (
        <div className="min-h-screen bg-[#FFF8F3]">
            {/* Header */}
            <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-pink-50">
                <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-text-main hover:text-pink-500 transition-colors"
                    >
                        <ArrowLeft size={18} />
                        Kembali
                    </Link>
                    {items.length > 0 && (
                        <button
                            onClick={clearCart}
                            className="text-xs font-medium text-red-400 hover:text-red-600 transition-colors"
                        >
                            Hapus Semua
                        </button>
                    )}
                </div>
            </div>

            <div className="max-w-lg mx-auto px-4 py-6">
                <h1 className="font-display text-2xl font-bold text-text-main mb-6">
                    Keranjang ({totalItems})
                </h1>

                {items.length === 0 ? (
                    <div className="text-center py-20">
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-pink-50 text-pink-300 mb-4">
                            <ShoppingCart size={36} />
                        </div>
                        <h3 className="text-lg font-bold text-text-main mb-1">
                            Keranjang kosong
                        </h3>
                        <p className="text-text-muted text-sm mb-6">
                            Yuk tambahkan produk ke keranjang~
                        </p>
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 bg-pink-500 text-white text-sm font-bold px-6 py-3 rounded-full hover:bg-pink-600 transition-colors"
                        >
                            Lihat Katalog
                        </Link>
                    </div>
                ) : (
                    <>
                        {/* Cart Items */}
                        <div className="space-y-3 mb-8">
                            {items.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-white rounded-2xl p-4 flex gap-3 items-center shadow-sm"
                                >
                                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-pink-50 flex-shrink-0 relative">
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            sizes="64px"
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="flex-grow min-w-0">
                                        <h4 className="text-sm font-semibold truncate">
                                            {item.name}
                                        </h4>
                                        <p className="text-sm font-bold text-pink-500">
                                            {formatRupiah(item.price)}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-1.5 flex-shrink-0">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                                        >
                                            <Minus size={14} weight="bold" />
                                        </button>
                                        <span className="w-8 text-center text-sm font-bold">
                                            {item.quantity}
                                        </span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                                        >
                                            <Plus size={14} weight="bold" />
                                        </button>
                                        <button
                                            onClick={() => removeItem(item.id)}
                                            className="w-8 h-8 rounded-full flex items-center justify-center text-red-300 hover:bg-red-50 hover:text-red-500 transition-colors ml-1"
                                        >
                                            <Trash size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Summary */}
                        <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-sm text-text-muted">
                                    Total ({totalItems} item)
                                </span>
                                <span className="text-xl font-bold text-text-main">
                                    {formatRupiah(totalPrice)}
                                </span>
                            </div>
                        </div>

                        {/* Checkout WhatsApp */}
                        <button
                            onClick={handleCheckoutWhatsApp}
                            className="w-full inline-flex justify-center items-center gap-2 rounded-full bg-[#25D366] px-4 py-4 text-base font-bold text-white shadow-md hover:bg-[#1ebd5a] hover:shadow-lg transition-all active:scale-[0.98]"
                        >
                            <WhatsappLogo size={24} weight="fill" />
                            Pesan via WhatsApp
                        </button>
                    </>
                )}
            </div>
        </div>
    )
}
