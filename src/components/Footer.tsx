import {
    InstagramLogo,
    WhatsappLogo,
} from '@phosphor-icons/react/dist/ssr'

export default function Footer() {
    return (
        <footer className="bg-white/60 backdrop-blur-sm border-t border-pink-100 pt-12 pb-8 mt-4">
            <div className="max-w-4xl mx-auto px-4 text-center">
                <div className="flex justify-center gap-4 mb-6">
                    <a
                        href="#"
                        className="w-11 h-11 rounded-full bg-pink-50 flex items-center justify-center text-pink-400 hover:bg-pink-100 hover:text-pink-600 transition-colors shadow-sm"
                        aria-label="Instagram"
                    >
                        <InstagramLogo size={22} weight="fill" />
                    </a>
                    <a
                        href="https://wa.me/6281912915084"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-11 h-11 rounded-full bg-green-50 flex items-center justify-center text-green-500 hover:bg-green-100 hover:text-green-700 transition-colors shadow-sm"
                        aria-label="WhatsApp"
                    >
                        <WhatsappLogo size={22} weight="fill" />
                    </a>
                </div>

                <p className="font-display text-base font-semibold text-text-main mb-1">
                    Mom&apos;s Meys Cake
                </p>
                <p className="text-text-muted text-sm mb-1">
                    Neglasari, Darangdan, Purwakarta
                </p>
                <p className="text-pink-400 text-sm font-semibold mb-6">
                    WA: 0819-1291-5084
                </p>

                <p className="text-xs text-text-muted/50">
                    ♥ 2026 Mom&apos;s Meys Cake
                </p>
            </div>
        </footer>
    )
}
