'use client'

import { useEffect, useCallback } from 'react'
import Image from 'next/image'
import { X, WhatsappLogo, Clock, CheckCircle } from '@phosphor-icons/react'
import type { Product } from '@/lib/types'

function formatRupiah(number: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(number)
}

const STORE_WA_NUMBER = '6281912915084'

export default function ProductModal({
    product,
    onClose,
}: {
    product: Product
    onClose: () => void
}) {
    const isReadyStock = product.po?.toLowerCase().includes('ready')

    const handleWhatsApp = () => {
        const message = `Halo Kak, saya tertarik untuk memesan produk *${product.name}*.\n\nApakah masih bisa diorder?`
        const waLink = `https://wa.me/${STORE_WA_NUMBER}?text=${encodeURIComponent(message)}`
        window.open(waLink, '_blank')
    }

    const handleEscape = useCallback(
        (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
        },
        [onClose]
    )

    useEffect(() => {
        document.body.classList.add('modal-open')
        document.addEventListener('keydown', handleEscape)

        // Push history state so mobile back button closes modal
        window.history.pushState({ modal: true }, '')
        let closedByPopState = false

        const handlePopState = () => {
            closedByPopState = true
            onClose()
        }
        window.addEventListener('popstate', handlePopState)

        return () => {
            document.body.classList.remove('modal-open')
            document.removeEventListener('keydown', handleEscape)
            window.removeEventListener('popstate', handlePopState)

            // Only go back if closed via X button (not via back button)
            if (!closedByPopState && window.history.state?.modal) {
                window.history.back()
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        <div
            className="fixed inset-0 z-50"
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
        >
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/30 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                <div className="flex min-h-full items-end justify-center p-0 text-center sm:items-center sm:p-4">
                    <div className="relative overflow-hidden bg-white text-left shadow-2xl w-full sm:my-8 sm:w-full sm:max-w-lg sm:rounded-3xl rounded-t-3xl modal-slide modal-active">
                        {/* Close */}
                        <button
                            onClick={onClose}
                            className="absolute right-4 top-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 backdrop-blur text-pink-500 hover:bg-pink-50 transition-colors focus:outline-none"
                        >
                            <X size={18} />
                        </button>

                        {/* Image */}
                        <div className="aspect-[4/5] w-full bg-pink-50 relative">
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                sizes="(max-width: 640px) 100vw, 512px"
                                className="object-cover"
                                priority
                            />
                        </div>

                        {/* Details */}
                        <div className="px-6 py-6 sm:p-8">
                            <h3 className="font-display text-2xl font-bold text-text-main leading-tight mb-2">
                                {product.name}
                            </h3>

                            <p className="text-xl font-bold text-pink-500 mb-6">
                                {formatRupiah(product.price)}
                            </p>

                            <div className="space-y-4 mb-8">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-wider text-pink-300 mb-1">
                                        Deskripsi
                                    </p>
                                    <p className="text-sm text-text-main leading-relaxed">
                                        {product.description || '-'}
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-pink-100">
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-wider text-pink-300 mb-1">
                                            Varian / Ukuran
                                        </p>
                                        <p className="text-sm text-text-main font-semibold">
                                            {product.variants || '-'}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-wider text-pink-300 mb-1">
                                            Estimasi PO
                                        </p>
                                        <div
                                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-sm font-bold ${isReadyStock
                                                ? 'bg-green-100 text-green-700'
                                                : 'bg-pink-100 text-pink-600'
                                                }`}
                                        >
                                            {isReadyStock ? (
                                                <CheckCircle size={16} weight="fill" />
                                            ) : (
                                                <Clock size={16} />
                                            )}
                                            {product.po || '-'}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* WhatsApp CTA */}
                            <button
                                onClick={handleWhatsApp}
                                className="w-full inline-flex justify-center items-center gap-2 rounded-full bg-[#25D366] px-4 py-4 text-base font-bold text-white shadow-md hover:bg-[#1ebd5a] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 transition-all"
                            >
                                <WhatsappLogo size={24} weight="fill" />
                                Pesan via WhatsApp
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
