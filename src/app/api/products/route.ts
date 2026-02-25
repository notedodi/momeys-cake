import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

// GET /api/products - Public: Fetch all products
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const search = searchParams.get('search')

        const products = await prisma.product.findMany({
            where: search
                ? {
                    name: {
                        contains: search,
                    },
                }
                : undefined,
            orderBy: [
                { isBestSeller: 'desc' },
                { createdAt: 'desc' },
            ],
        })

        return NextResponse.json(products)
    } catch (error) {
        console.error('Error fetching products:', error)
        return NextResponse.json(
            { error: 'Failed to fetch products' },
            { status: 500 }
        )
    }
}

// POST /api/products - Admin only: Create new product
export async function POST(request: NextRequest) {
    try {
        const session = await auth()
        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const body = await request.json()
        const { name, price, image, description, variants, po, isBestSeller } = body

        if (!name || !price || !image) {
            return NextResponse.json(
                { error: 'Name, price, and image are required' },
                { status: 400 }
            )
        }

        const product = await prisma.product.create({
            data: {
                name,
                price: parseInt(price),
                image,
                description: description || '',
                variants: variants || '',
                po: po || '',
                isBestSeller: isBestSeller || false,
            },
        })

        revalidatePath('/')
        return NextResponse.json(product, { status: 201 })
    } catch (error) {
        console.error('Error creating product:', error)
        return NextResponse.json(
            { error: 'Failed to create product' },
            { status: 500 }
        )
    }
}
