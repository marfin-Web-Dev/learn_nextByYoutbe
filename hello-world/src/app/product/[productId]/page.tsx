export default async function PrductDetails({params}: {
    params: Promise<{productId: string }>;
}){
    const productId = (await params).productId;
    return <h1> Details About Product {productId} </h1>
}