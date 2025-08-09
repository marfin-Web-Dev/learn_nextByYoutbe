import Link from "next/link"


export default function PrductList(){
    const productId = 10
    return(
        <>
        <Link href="/">Home</Link>
        <h1>Product List</h1>
        <h1><Link href="/product/1">product 1</Link></h1>
        <h1>Product 2</h1>
        <h1>Product 3</h1>
        <h1>
            <Link href={`/product/${productId}`}>Product {productId}</Link>
        </h1>

        </>
    )
}