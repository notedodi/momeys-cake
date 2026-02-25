'use client'

import {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
    type ReactNode,
} from 'react'

export type CartItem = {
    id: number
    name: string
    price: number
    image: string
    quantity: number
}

type CartContextType = {
    items: CartItem[]
    addItem: (product: { id: number; name: string; price: number; image: string }) => void
    removeItem: (id: number) => void
    updateQuantity: (id: number, quantity: number) => void
    clearCart: () => void
    totalItems: number
    totalPrice: number
}

const CartContext = createContext<CartContextType | null>(null)

const CART_STORAGE_KEY = 'momeys-cake-cart'

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([])
    const [loaded, setLoaded] = useState(false)

    // Load from localStorage on mount
    useEffect(() => {
        try {
            const stored = localStorage.getItem(CART_STORAGE_KEY)
            if (stored) {
                setItems(JSON.parse(stored))
            }
        } catch { }
        setLoaded(true)
    }, [])

    // Save to localStorage whenever items change
    useEffect(() => {
        if (loaded) {
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
        }
    }, [items, loaded])

    const addItem = useCallback(
        (product: { id: number; name: string; price: number; image: string }) => {
            setItems((prev) => {
                const existing = prev.find((item) => item.id === product.id)
                if (existing) {
                    return prev.map((item) =>
                        item.id === product.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    )
                }
                return [...prev, { ...product, quantity: 1 }]
            })
        },
        []
    )

    const removeItem = useCallback((id: number) => {
        setItems((prev) => prev.filter((item) => item.id !== id))
    }, [])

    const updateQuantity = useCallback((id: number, quantity: number) => {
        if (quantity <= 0) {
            setItems((prev) => prev.filter((item) => item.id !== id))
        } else {
            setItems((prev) =>
                prev.map((item) => (item.id === id ? { ...item, quantity } : item))
            )
        }
    }, [])

    const clearCart = useCallback(() => setItems([]), [])

    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
    const totalPrice = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    )

    return (
        <CartContext.Provider
            value={{
                items,
                addItem,
                removeItem,
                updateQuantity,
                clearCart,
                totalItems,
                totalPrice,
            }}
        >
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const context = useContext(CartContext)
    if (!context) {
        throw new Error('useCart must be used within a CartProvider')
    }
    return context
}
