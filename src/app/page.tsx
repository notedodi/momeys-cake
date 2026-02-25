import { prisma } from '@/lib/prisma'
import Image from 'next/image'
import ProductGrid from '@/components/ProductGrid'
import FloatingCartButton from '@/components/FloatingCartButton'
import Footer from '@/components/Footer'

export default async function Home() {
  const products = await prisma.product.findMany({
    orderBy: [{ isBestSeller: 'desc' }, { createdAt: 'desc' }],
  })

  const serialized = products.map((p: { id: number; name: string; price: number; image: string; description: string; variants: string; po: string; isBestSeller: boolean }) => ({
    id: p.id,
    name: p.name,
    price: p.price,
    image: p.image,
    description: p.description,
    variants: p.variants,
    po: p.po,
    isBestSeller: p.isBestSeller,
  }))

  return (
    <>
      {/* HEADER */}
      <header className="pt-10 pb-6 px-4 text-center max-w-3xl mx-auto">
        <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden mb-3 float-anim shadow-md mx-auto">
          <Image src="/logo.png" alt="Mom's Meys Cake" width={112} height={112} className="w-full h-full object-cover" priority />
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-1 text-text-main">
          Mom&apos;s Meys Cake
        </h1>
        <p className="text-text-muted text-sm md:text-base font-medium mb-1">
          Cake &amp; Kuker Spesial Lebaran
        </p>

      </header>

      {/* CATALOG */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <ProductGrid initialProducts={serialized} />
      </main>

      {/* FOOTER */}
      <Footer />

      {/* Floating Cart */}
      <FloatingCartButton />
    </>
  )
}
