'use client'

import { useState, useEffect, useCallback } from 'react'
import { signOut } from 'next-auth/react'
import {
    Cake,
    Eye,
    SignOut,
    PlusCircle,
    Star,
    CheckCircle,
    Clock,
    PencilSimple,
    Trash,
    Package,
    ImageBroken,
    X,
    Upload,
} from '@phosphor-icons/react'
import type { Product } from '@/lib/types'

function formatRupiah(n: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(n)
}

// ===== TOAST =====
function Toast({
    message,
    type,
    onDone,
}: {
    message: string
    type: 'success' | 'error'
    onDone: () => void
}) {
    useEffect(() => {
        const timer = setTimeout(onDone, 3000)
        return () => clearTimeout(timer)
    }, [onDone])

    return (
        <div
            className={`toast-enter px-4 py-3 rounded-2xl text-sm font-semibold shadow-lg ${type === 'success'
                    ? 'bg-green-500 text-white'
                    : 'bg-red-500 text-white'
                }`}
        >
            {message}
        </div>
    )
}

export default function AdminDashboard() {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [editProduct, setEditProduct] = useState<Product | null>(null)
    const [deleteTarget, setDeleteTarget] = useState<Product | null>(null)
    const [toast, setToast] = useState<{
        message: string
        type: 'success' | 'error'
    } | null>(null)
    const [cloudinaryConfigured, setCloudinaryConfigured] = useState(false)

    // Form state
    const [formName, setFormName] = useState('')
    const [formPrice, setFormPrice] = useState('')
    const [formImage, setFormImage] = useState('')
    const [formDesc, setFormDesc] = useState('')
    const [formVariants, setFormVariants] = useState('')
    const [formPo, setFormPo] = useState('')
    const [formBestSeller, setFormBestSeller] = useState(false)
    const [formSubmitting, setFormSubmitting] = useState(false)
    const [uploading, setUploading] = useState(false)

    const showToast = useCallback(
        (message: string, type: 'success' | 'error' = 'success') => {
            setToast({ message, type })
        },
        []
    )

    const fetchProducts = useCallback(async () => {
        try {
            const res = await fetch('/api/products')
            const data = await res.json()
            setProducts(data)
        } catch {
            showToast('Gagal memuat produk', 'error')
        } finally {
            setLoading(false)
        }
    }, [showToast])

    useEffect(() => {
        fetchProducts()
        // Check Cloudinary config
        fetch('/api/upload')
            .then((r) => r.json())
            .then((d) => setCloudinaryConfigured(d.configured))
            .catch(() => { })
    }, [fetchProducts])

    // Stats
    const statTotal = products.length
    const statBest = products.filter((p) => p.isBestSeller).length
    const statReady = products.filter((p) =>
        p.po?.toLowerCase().includes('ready')
    ).length
    const statPo = products.filter(
        (p) => p.po && !p.po.toLowerCase().includes('ready')
    ).length

    // Open form
    const openForm = (product?: Product) => {
        if (product) {
            setEditProduct(product)
            setFormName(product.name)
            setFormPrice(String(product.price))
            setFormImage(product.image)
            setFormDesc(product.description)
            setFormVariants(product.variants)
            setFormPo(product.po)
            setFormBestSeller(product.isBestSeller)
        } else {
            setEditProduct(null)
            setFormName('')
            setFormPrice('')
            setFormImage('')
            setFormDesc('')
            setFormVariants('')
            setFormPo('')
            setFormBestSeller(false)
        }
        setShowForm(true)
    }

    const closeForm = () => {
        setShowForm(false)
        setEditProduct(null)
    }

    // Image upload
    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        setUploading(true)
        try {
            const formData = new FormData()
            formData.append('file', file)
            const res = await fetch('/api/upload', { method: 'POST', body: formData })
            const data = await res.json()

            if (res.ok) {
                setFormImage(data.url)
                showToast('Gambar berhasil diupload!')
            } else {
                showToast(data.error || 'Gagal upload gambar', 'error')
            }
        } catch {
            showToast('Gagal upload gambar', 'error')
        } finally {
            setUploading(false)
        }
    }

    // Submit form
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setFormSubmitting(true)

        const payload = {
            name: formName,
            price: parseInt(formPrice),
            image: formImage,
            description: formDesc,
            variants: formVariants,
            po: formPo,
            isBestSeller: formBestSeller,
        }

        try {
            const url = editProduct
                ? `/api/products/${editProduct.id}`
                : '/api/products'
            const method = editProduct ? 'PUT' : 'POST'

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            })

            if (res.ok) {
                showToast(
                    editProduct
                        ? 'Produk berhasil diperbarui!'
                        : 'Produk berhasil ditambahkan!'
                )
                closeForm()
                fetchProducts()
            } else {
                const data = await res.json()
                showToast(data.error || 'Gagal menyimpan produk', 'error')
            }
        } catch {
            showToast('Gagal menyimpan produk', 'error')
        } finally {
            setFormSubmitting(false)
        }
    }

    // Delete
    const handleDelete = async () => {
        if (!deleteTarget) return

        try {
            const res = await fetch(`/api/products/${deleteTarget.id}`, {
                method: 'DELETE',
            })
            if (res.ok) {
                showToast('Produk berhasil dihapus!')
                fetchProducts()
            } else {
                showToast('Gagal menghapus produk', 'error')
            }
        } catch {
            showToast('Gagal menghapus produk', 'error')
        } finally {
            setDeleteTarget(null)
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA]">
                <div className="text-text-muted text-sm animate-pulse">
                    Memuat data...
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#F8F9FA]">
            {/* Top Bar */}
            <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-40">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#FFF1E6] flex items-center justify-center">
                            <Cake size={20} />
                        </div>
                        <div>
                            <h1 className="text-base font-semibold leading-tight">
                                Admin Panel
                            </h1>
                            <p className="text-xs text-text-muted">
                                Mom&apos;s Meys Cake
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <a
                            href="/"
                            target="_blank"
                            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-text-main px-3 py-2 rounded-xl hover:bg-gray-100 transition-colors"
                        >
                            <Eye size={14} /> Lihat Katalog
                        </a>
                        <button
                            onClick={() => signOut({ callbackUrl: '/admin/login' })}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-red-500 hover:text-red-700 px-3 py-2 rounded-xl hover:bg-red-50 transition-colors"
                        >
                            <SignOut size={14} /> Keluar
                        </button>
                    </div>
                </div>
            </header>

            {/* Dashboard Content */}
            <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
                {/* Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                    <div className="bg-white rounded-2xl p-4 border border-gray-100">
                        <p className="text-xs text-text-muted font-medium mb-1">
                            Total Produk
                        </p>
                        <p className="text-2xl font-bold">{statTotal}</p>
                    </div>
                    <div className="bg-white rounded-2xl p-4 border border-gray-100">
                        <p className="text-xs text-text-muted font-medium mb-1">
                            Best Seller
                        </p>
                        <p className="text-2xl font-bold text-amber-500">{statBest}</p>
                    </div>
                    <div className="bg-white rounded-2xl p-4 border border-gray-100">
                        <p className="text-xs text-text-muted font-medium mb-1">
                            Ready Stock
                        </p>
                        <p className="text-2xl font-bold text-green-600">{statReady}</p>
                    </div>
                    <div className="bg-white rounded-2xl p-4 border border-gray-100">
                        <p className="text-xs text-text-muted font-medium mb-1">
                            Pre-Order
                        </p>
                        <p className="text-2xl font-bold text-blue-500">{statPo}</p>
                    </div>
                </div>

                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold">Daftar Produk</h2>
                    <button
                        onClick={() => openForm()}
                        className="inline-flex items-center gap-2 bg-text-main text-white text-sm font-semibold px-5 py-3 rounded-2xl hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-text-main focus:ring-offset-2 transition-all shadow-sm"
                    >
                        <PlusCircle size={20} /> Tambah Produk
                    </button>
                </div>

                {/* Product List */}
                {products.length === 0 ? (
                    <div className="text-center py-20">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 text-text-muted mb-4">
                            <Package size={32} />
                        </div>
                        <h3 className="text-lg font-medium text-text-main">
                            Belum ada produk
                        </h3>
                        <p className="text-text-muted text-sm mt-1 mb-6">
                            Mulai tambahkan produk pertamamu.
                        </p>
                        <button
                            onClick={() => openForm()}
                            className="inline-flex items-center gap-2 bg-text-main text-white text-sm font-semibold px-5 py-3 rounded-2xl hover:bg-gray-700 transition-all"
                        >
                            <PlusCircle size={20} /> Tambah Produk
                        </button>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {products.map((product, idx) => (
                            <div
                                key={product.id}
                                className="bg-white rounded-2xl border border-gray-100 p-4 flex gap-4 items-center fade-in hover:shadow-sm transition-shadow"
                                style={{ animationDelay: `${idx * 50}ms` }}
                            >
                                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0 relative">
                                    {product.image ? (
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                                const target = e.target as HTMLImageElement
                                                target.style.display = 'none'
                                                target.parentElement!.innerHTML =
                                                    '<div class="w-full h-full flex items-center justify-center text-text-muted"><svg width="24" height="24" viewBox="0 0 256 256"><path fill="currentColor" d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Z"/></svg></div>'
                                            }}
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-text-muted">
                                            <ImageBroken size={24} />
                                        </div>
                                    )}
                                </div>
                                <div className="flex-grow min-w-0">
                                    <div className="flex items-start gap-2">
                                        <h4 className="text-sm sm:text-base font-semibold truncate">
                                            {product.name}
                                        </h4>
                                        {product.isBestSeller && (
                                            <span className="flex-shrink-0 inline-flex items-center gap-1 text-[10px] font-semibold bg-amber-50 text-amber-600 px-2 py-0.5 rounded-full">
                                                <Star size={10} weight="fill" className="text-amber-400" />
                                                Best
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-sm font-medium text-text-muted">
                                        {formatRupiah(product.price)}
                                    </p>
                                    <p className="text-xs text-text-muted mt-0.5 truncate hidden sm:block">
                                        {product.description}
                                    </p>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-1.5 flex-shrink-0">
                                    <button
                                        onClick={() => openForm(product)}
                                        className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-green-50 text-text-muted hover:text-text-main transition-colors"
                                        title="Edit"
                                    >
                                        <PencilSimple size={18} />
                                    </button>
                                    <button
                                        onClick={() => setDeleteTarget(product)}
                                        className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-red-50 text-text-muted hover:text-red-500 transition-colors"
                                        title="Hapus"
                                    >
                                        <Trash size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            {/* ===== PRODUCT FORM MODAL ===== */}
            {showForm && (
                <div className="fixed inset-0 z-50" role="dialog" aria-modal="true">
                    <div
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm"
                        onClick={closeForm}
                    />
                    <div className="fixed inset-0 z-10 overflow-y-auto">
                        <div className="flex min-h-full items-end justify-center p-0 sm:items-center sm:p-4">
                            <div className="relative bg-white w-full sm:max-w-xl sm:rounded-3xl rounded-t-3xl shadow-xl max-h-[95vh] overflow-y-auto">
                                {/* Header */}
                                <div className="sticky top-0 bg-white/90 backdrop-blur-md z-10 px-6 pt-6 pb-4 border-b border-gray-100 flex items-center justify-between">
                                    <h3 className="text-lg font-semibold">
                                        {editProduct ? 'Edit Produk' : 'Tambah Produk'}
                                    </h3>
                                    <button
                                        onClick={closeForm}
                                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                                    >
                                        <X size={18} />
                                    </button>
                                </div>

                                {/* Form */}
                                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                                    {/* Image */}
                                    <div>
                                        <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                                            Gambar Produk
                                        </label>

                                        {/* Upload button (if Cloudinary configured) */}
                                        {cloudinaryConfigured && (
                                            <div className="mb-3">
                                                <label className="inline-flex items-center gap-2 px-4 py-2.5 bg-gray-100 text-sm font-medium text-text-main rounded-2xl cursor-pointer hover:bg-gray-200 transition-colors">
                                                    <Upload size={16} />
                                                    {uploading ? 'Mengupload...' : 'Upload Gambar'}
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        className="hidden"
                                                        onChange={handleImageUpload}
                                                        disabled={uploading}
                                                    />
                                                </label>
                                            </div>
                                        )}

                                        {/* URL input */}
                                        <input
                                            type="url"
                                            className="block w-full px-4 py-3 bg-gray-50 border border-transparent rounded-2xl text-sm placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-pink-200 focus:bg-white transition-all"
                                            placeholder="https://images.unsplash.com/photo-..."
                                            value={formImage}
                                            onChange={(e) => setFormImage(e.target.value)}
                                            required
                                        />

                                        {/* Preview */}
                                        {formImage && (
                                            <div className="mt-3 rounded-2xl overflow-hidden aspect-video bg-gray-100">
                                                <img
                                                    src={formImage}
                                                    alt="Preview"
                                                    className="w-full h-full object-cover"
                                                    onError={(e) => {
                                                        ; (e.target as HTMLImageElement).style.display = 'none'
                                                    }}
                                                />
                                            </div>
                                        )}
                                    </div>

                                    {/* Name */}
                                    <div>
                                        <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                                            Nama Produk
                                        </label>
                                        <input
                                            type="text"
                                            className="block w-full px-4 py-3 bg-gray-50 border border-transparent rounded-2xl text-sm placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-pink-200 focus:bg-white transition-all"
                                            placeholder="Contoh: Nastar Premium"
                                            value={formName}
                                            onChange={(e) => setFormName(e.target.value)}
                                            required
                                        />
                                    </div>

                                    {/* Price */}
                                    <div>
                                        <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                                            Harga (Rp)
                                        </label>
                                        <input
                                            type="number"
                                            className="block w-full px-4 py-3 bg-gray-50 border border-transparent rounded-2xl text-sm placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-pink-200 focus:bg-white transition-all"
                                            placeholder="125000"
                                            value={formPrice}
                                            onChange={(e) => setFormPrice(e.target.value)}
                                            required
                                            min={0}
                                        />
                                    </div>

                                    {/* Description */}
                                    <div>
                                        <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                                            Deskripsi
                                        </label>
                                        <textarea
                                            rows={3}
                                            className="block w-full px-4 py-3 bg-gray-50 border border-transparent rounded-2xl text-sm placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-pink-200 focus:bg-white transition-all resize-none"
                                            placeholder="Ceritakan tentang produk ini..."
                                            value={formDesc}
                                            onChange={(e) => setFormDesc(e.target.value)}
                                            required
                                        />
                                    </div>

                                    {/* Variants & PO */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                                                Varian / Ukuran
                                            </label>
                                            <input
                                                type="text"
                                                className="block w-full px-4 py-3 bg-gray-50 border border-transparent rounded-2xl text-sm placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-pink-200 focus:bg-white transition-all"
                                                placeholder="Toples 500gr"
                                                value={formVariants}
                                                onChange={(e) => setFormVariants(e.target.value)}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                                                Estimasi PO
                                            </label>
                                            <input
                                                type="text"
                                                className="block w-full px-4 py-3 bg-gray-50 border border-transparent rounded-2xl text-sm placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-pink-200 focus:bg-white transition-all"
                                                placeholder="H-2 / Ready Stock"
                                                value={formPo}
                                                onChange={(e) => setFormPo(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    {/* Best Seller Toggle */}
                                    <div className="flex items-center gap-3 pt-1">
                                        <button
                                            type="button"
                                            onClick={() => setFormBestSeller(!formBestSeller)}
                                            className={`relative w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none ${formBestSeller ? 'bg-amber-400' : 'bg-gray-200'
                                                }`}
                                        >
                                            <span
                                                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${formBestSeller ? 'translate-x-5' : 'translate-x-0'
                                                    }`}
                                            />
                                        </button>
                                        <label
                                            className="text-sm font-medium cursor-pointer"
                                            onClick={() => setFormBestSeller(!formBestSeller)}
                                        >
                                            Tandai sebagai Best Seller
                                        </label>
                                    </div>

                                    {/* Submit */}
                                    <button
                                        type="submit"
                                        disabled={formSubmitting}
                                        className="w-full py-3.5 bg-text-main text-white text-sm font-semibold rounded-2xl hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-text-main focus:ring-offset-2 transition-all mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {formSubmitting
                                            ? 'Menyimpan...'
                                            : editProduct
                                                ? 'Simpan Perubahan'
                                                : 'Simpan Produk'}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* ===== DELETE CONFIRM MODAL ===== */}
            {deleteTarget && (
                <div className="fixed inset-0 z-50" role="dialog" aria-modal="true">
                    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" />
                    <div className="fixed inset-0 z-10 flex items-center justify-center p-4">
                        <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-xl text-center">
                            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-red-50 text-red-500 mb-4">
                                <Trash size={28} />
                            </div>
                            <h3 className="text-lg font-semibold mb-1">Hapus Produk?</h3>
                            <p className="text-sm text-text-muted mb-6">
                                <strong>{deleteTarget.name}</strong> akan dihapus permanen.
                            </p>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => setDeleteTarget(null)}
                                    className="flex-1 py-3 text-sm font-semibold rounded-2xl border border-gray-200 hover:bg-gray-50 transition-colors"
                                >
                                    Batal
                                </button>
                                <button
                                    onClick={handleDelete}
                                    className="flex-1 py-3 text-sm font-semibold rounded-2xl bg-red-500 text-white hover:bg-red-600 transition-colors"
                                >
                                    Hapus
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Toast */}
            <div className="fixed top-4 right-4 z-[100] space-y-2">
                {toast && (
                    <Toast
                        message={toast.message}
                        type={toast.type}
                        onDone={() => setToast(null)}
                    />
                )}
            </div>
        </div>
    )
}
