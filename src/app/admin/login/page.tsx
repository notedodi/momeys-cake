'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Lock, Key } from '@phosphor-icons/react'

export default function AdminLoginPage() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            const result = await signIn('credentials', {
                username,
                password,
                redirect: false,
            })

            if (result?.error) {
                setError('Username atau password salah. Coba lagi.')
                setPassword('')
            } else {
                router.push('/admin')
                router.refresh()
            }
        } catch {
            setError('Terjadi kesalahan. Coba lagi.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4 bg-[#F8F9FA]">
            <div className="w-full max-w-sm">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#FFF1E6] text-text-main mb-4">
                        <Lock size={32} />
                    </div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Admin Panel
                    </h1>
                    <p className="text-text-muted text-sm mt-1">
                        Mom&apos;s Meys Cake
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100"
                >
                    <div className="mb-4">
                        <label
                            htmlFor="username"
                            className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2"
                        >
                            Username
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Key size={16} className="text-text-muted" />
                            </div>
                            <input
                                type="text"
                                id="username"
                                autoComplete="username"
                                className="block w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-transparent rounded-2xl text-sm placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-pink-200 focus:bg-white transition-all"
                                placeholder="Masukkan username..."
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="mb-4">
                        <label
                            htmlFor="password"
                            className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2"
                        >
                            Password
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Lock size={16} className="text-text-muted" />
                            </div>
                            <input
                                type="password"
                                id="password"
                                autoComplete="current-password"
                                className="block w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-transparent rounded-2xl text-sm placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-pink-200 focus:bg-white transition-all"
                                placeholder="Masukkan password..."
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    {error && (
                        <p className="text-red-500 text-xs mb-4">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3.5 bg-text-main text-white text-sm font-semibold rounded-2xl hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-text-main focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Memproses...' : 'Masuk'}
                    </button>
                </form>
            </div>
        </div>
    )
}
