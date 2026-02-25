import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import {
    ArrowLeft,
    WhatsappLogo,
    Clock,
    CheckCircle,
    Star,
} from '@phosphor-icons/react/dist/ssr'
import AddToCartButton from '@/components/AddToCartButton'
import type { Metadata } from 'next'

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params
    const product = await prisma.product.findUnique({
        where: { id: parseInt(id) },
    })
    if (!product) return { title: 'Produk Tidak Ditemukan' }

    return {
        title: `${product.name} — Mom's Meys Cake`,
        description: product.description,
        openGraph: {
            title: product.name,
            description: product.description,
            images: [product.image],
        },
    }
}

function formatRupiah(number: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(number)
}

const STORE_WA_NUMBER = '6281912915084'

export default async function ProductDetailPage({ params }: Props) {
    const { id } = await params
    const product = await prisma.product.findUnique({
        where: { id: parseInt(id) },
    })

    if (!product) notFound()

    const isReadyStock = product.po?.toLowerCase().includes('ready')
    const waMessage = `Halo Kak, saya tertarik untuk memesan produk *${product.name}*.\n\nApakah masih bisa diorder?`
    const waLink = `https://wa.me/${STORE_WA_NUMBER}?text=${encodeURIComponent(waMessage)}`

    return (
        <div className="min-h-screen bg-[#FFF8F3]">
            {/* Back button */}
            <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-pink-50">
                <div className="max-w-lg mx-auto px-4 py-3 flex items-center">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-text-main hover:text-pink-500 transition-colors"
                    >
                        <ArrowLeft size={18} />
                        Kembali
                    </Link>
                </div>
            </div>

            <div className="max-w-lg mx-auto">
                {/* Product Image */}
                <div className="aspect-[4/5] w-full bg-pink-50 relative">
                    <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
                        {product.isBestSeller && (
                            <div className="bg-pink-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                                <Star size={12} weight="fill" />
                                Best Seller
                            </div>
                        )}
                        {isReadyStock && (
                            <div className="bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                                <CheckCircle size={12} weight="fill" />
                                Ready Stock
                            </div>
                        )}
                    </div>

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
                <div className="px-5 py-6 sm:px-8 sm:py-8">
                    <h1 className="font-display text-2xl font-bold text-text-main leading-tight mb-2">
                        {product.name}
                    </h1>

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

                    {/* Action Buttons */}
                    <div className="space-y-3">
                        <AddToCartButton
                            product={{
                                id: product.id,
                                name: product.name,
                                price: product.price,
                                image: product.image,
                            }}
                        />
                        <a
                            href={waLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex justify-center items-center gap-2 rounded-full bg-[#25D366] px-4 py-4 text-base font-bold text-white shadow-md hover:bg-[#1ebd5a] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 transition-all"
                        >
                            <WhatsappLogo size={24} weight="fill" />
                            Pesan Langsung via WhatsApp
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}
