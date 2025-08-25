import axios from '@/lib/api/axios'
import ProductListClient from './ProductListClient'

export type Product = {
    objectId: string,
    title: string,
    price: number,
    stock: number,
    image: string,
    ratings: number
}

// fetch API di server component
export default async function ProductPage() {
    const res = await axios.get<Product[]>('/products')
    const products = res?.data

    return <ProductListClient products={products} />
}
