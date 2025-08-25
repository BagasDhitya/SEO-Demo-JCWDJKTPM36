'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect } from "react"

import { pageView, event } from "@/lib/analytics/ga"
import { Product } from "./page"

export default function ProductListClient({ products }: { products: Product[] }) {
    const pathname = usePathname()

    useEffect(() => {
        pageView(pathname) // track page view hanya di browser
    }, [pathname])

    return (
        <main className="px-6 py-10 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-green-700">
                Daftar Produk
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {
                    products?.map((item, key) => {
                        return (
                            <Link
                                key={key}
                                href={`/products/${item.objectId}`}
                                onClick={() => event({
                                    action: 'Click Product',
                                    category: 'Products Page',
                                    label: item.title
                                })}
                            >
                                <div className="bg-white shadow rounded-lg p-4 hover:shadow-lg transition">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        width={400}
                                        height={300}
                                        className="w-full h-48 object-cover rounded-lg mb-4"
                                    />
                                    <h2 className="text-xl font-semibold mb-2">{item.title}</h2>
                                    <p className="text-gray-600 mb-1">Rp {item.price.toLocaleString()}</p>
                                    <p className="text-sm text-gray-500 mb-2">Stok : {item.stock}</p>
                                    <p className="text-yellow-500 text-sm">
                                        {item.ratings ? item.ratings.toFixed(1) : 'Belum ada rating'}
                                    </p>
                                </div>
                            </Link>
                        )
                    })
                }
            </div>
        </main>
    )
}
