"use client";

import { usePathname } from "next/navigation";

export default function NotFound(){

    const pathname = usePathname()
    const productId = pathname.split("/")[2];
    const reviewId = pathname.split("/")[4]


    return (
        <div>
            <h2>THIS TIME THIS {reviewId} review IS Not Found on the product {productId}</h2>
            
        </div>
    )
}