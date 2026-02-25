import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const products = [
    {
        name: 'Signature Strawberry Shortcake',
        price: 285000,
        image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=800&auto=format&fit=crop',
        description: 'Sponge cake vanilla yang sangat lembut, dilapisi dengan fresh cream premium dan potongan strawberry segar. Rasanya manis yang pas dan tidak bikin eneg.',
        variants: 'Diameter 15cm & 20cm',
        po: 'H-2',
        isBestSeller: true,
    },
    {
        name: 'Nastar Wisman Premium',
        price: 125000,
        image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=800&auto=format&fit=crop',
        description: 'Kue kering klasik nastar yang lumer di mulut. Dibuat menggunakan 100% butter Wisman dan selai nanas homemade yang legit.',
        variants: 'Toples 500gr',
        po: 'H-3',
        isBestSeller: true,
    },
    {
        name: 'Classic Tiramisu Dessert Box',
        price: 75000,
        image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=800&auto=format&fit=crop',
        description: 'Layer ladyfingers yang dicelup espresso asli, mascarpone cheese cream yang creamy, dan taburan cocoa powder murni.',
        variants: 'Box 10x10cm',
        po: 'Ready Stock',
        isBestSeller: true,
    },
    {
        name: 'Kaastengels Keju Edam',
        price: 135000,
        image: 'https://images.unsplash.com/photo-1605807646983-377bc5a76493?q=80&w=800&auto=format&fit=crop',
        description: 'Kue keju renyah dan gurih dengan menggunakan full keju Edam kualitas ekspor. Pecah di mulut pada gigitan pertama.',
        variants: 'Toples 500gr',
        po: 'H-3',
        isBestSeller: false,
    },
    {
        name: 'Earl Grey Lavender Cake',
        price: 320000,
        image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=800&auto=format&fit=crop',
        description: 'Kue elegan dengan infus teh Earl Grey dan wangi lavender yang menenangkan. Dilapisi buttercream ringan.',
        variants: 'Diameter 20cm',
        po: 'H-2',
        isBestSeller: false,
    },
    {
        name: 'Soft Baked Choco Chunk Cookies',
        price: 65000,
        image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=800&auto=format&fit=crop',
        description: 'Cookies ala New York yang renyah di luar tapi soft dan chewy di dalam. Berlimpah potongan dark chocolate premium.',
        variants: 'Box isi 6 pcs',
        po: 'H-1',
        isBestSeller: false,
    },
    {
        name: 'Putri Salju Mede',
        price: 110000,
        image: 'https://images.unsplash.com/photo-1558024920-b41e1887dc32?q=80&w=800&auto=format&fit=crop',
        description: 'Kue kering dengan campuran kacang mede panggang halus, dibalut gula halus dingin yang manis dan lumer.',
        variants: 'Toples 500gr',
        po: 'H-3',
        isBestSeller: false,
    },
    {
        name: 'Matcha Opera Cake',
        price: 350000,
        image: 'https://images.unsplash.com/photo-1514056052883-d017fddd0426?q=80&w=800&auto=format&fit=crop',
        description: 'Paduan almond sponge cake, matcha buttercream, dan dark chocolate ganache yang memberikan kombinasi rasa pahit-manis sempurna.',
        variants: 'Ukuran 20x20cm',
        po: 'H-3',
        isBestSeller: false,
    },
]

async function main() {
    console.log('Seeding database...')

    // Delete existing products
    await prisma.product.deleteMany()

    // Insert products
    for (const product of products) {
        await prisma.product.create({ data: product })
    }

    console.log(`Seeded ${products.length} products!`)
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
