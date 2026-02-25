import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            name: 'Admin Login',
            credentials: {
                username: { label: 'Username', type: 'text' },
                password: { label: 'Password', type: 'password' },
            },
            async authorize(credentials) {
                const adminUsername = process.env.ADMIN_USERNAME || 'admin'
                const adminPassword = process.env.ADMIN_PASSWORD || 'momeys2026'

                if (
                    credentials?.username === adminUsername &&
                    credentials?.password === adminPassword
                ) {
                    return {
                        id: '1',
                        name: 'Admin',
                        email: 'admin@momeysmeys.com',
                    }
                }
                return null
            },
        }),
    ],
    pages: {
        signIn: '/admin/login',
    },
    session: {
        strategy: 'jwt',
        maxAge: 24 * 60 * 60, // 24 hours
    },
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id
            }
            return token
        },
        async session({ session, token }) {
            if (token && session.user) {
                session.user.id = token.id as string
            }
            return session
        },
        async authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user
            const isOnAdmin = nextUrl.pathname.startsWith('/admin')
            const isOnLoginPage = nextUrl.pathname === '/admin/login'

            if (isOnAdmin && !isOnLoginPage && !isLoggedIn) {
                return Response.redirect(new URL('/admin/login', nextUrl))
            }

            if (isOnLoginPage && isLoggedIn) {
                return Response.redirect(new URL('/admin', nextUrl))
            }

            return true
        },
    },
    trustHost: true,
})
