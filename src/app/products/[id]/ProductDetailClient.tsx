'use client'
import { usePathname } from "next/navigation"
import { useEffect } from "react"
import { pageView, event } from "@/lib/analytics/ga"
import { Product } from "../page"

export default function ProductDetailClient({ product }: { product: Product }) {

    const pathname = usePathname()

    useEffect(() => {
        pageView(pathname)
    }, [pathname])

    return (
        <main className="px-6 py-10 max-w-3xl mx-auto">
            <div className="bg-white shadow rounded-lg p-6 flex flex-col md:flex-row mb-6">
                <img
                    src={product.image}
                    alt={product.title}
                    width={500}
                    height={300}
                    className="w-full md:w-1/2 h-72 object-cover rounded-lg"
                />
                <div className="flex-1">
                    <h1 className="text-2xl font-bold text-green-700 mb-3">
                        {product.title}
                    </h1>
                    <p className="text-xl text-gray-800">
                        Rp {product.price.toLocaleString()}
                    </p>
                    <p className="text-gray-600 mb-2">
                        Stok : {product.stock}
                    </p>
                    <p className="text-yellow-500 mb-4">
                        {
                            product.ratings ? product.ratings.toFixed(1) : 'Belum ada rating'
                        }
                    </p>
                    <button
                        className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                        onClick={() => event({
                            action: 'Add to Cart',
                            category: 'Product Detail',
                            label: product.title,
                            value: product.price
                        })}
                    >
                        Tambah ke Keranjang
                    </button>
                </div>
            </div>
        </main>
    )
}
