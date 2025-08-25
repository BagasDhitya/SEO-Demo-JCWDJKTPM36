'use client'

import { usePathname } from "next/navigation"
import { ReactNode, useEffect } from "react"
import { initGA, pageView } from '@/lib/analytics/ga'

export default function GoogleAnalyticProvider({ children }: { children: ReactNode }) {
    const pathname = usePathname()

    useEffect(() => {
        initGA() // inisialisasi google analytic setiap visit halaman
    }, [])

    useEffect(() => {
        pageView(pathname) // mengirim report ke GA visitor sedang berada di halaman mana
    }, [pathname])

    return (
        <>
            {children}
        </>
    )
}