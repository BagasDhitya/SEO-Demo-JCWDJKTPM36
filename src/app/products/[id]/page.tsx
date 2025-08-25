import axios from '@/lib/api/axios'
import ProductDetailClient from './ProductDetailClient'

import { Product } from '../page'

// static params
export async function generateStaticParams() {
    const res = await axios.get<Product[]>('/products')
    return res?.data?.map((product) => ({
        id: product.objectId
    }))
}

// fetch API di server component
export default async function ProductDetailPage({ params }: any) {
    const res = await axios.get<Product>(`/products/${params.id}`)
    const product = res?.data

    return <ProductDetailClient product={product} />
}