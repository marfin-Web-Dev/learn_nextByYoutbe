import { notFound, redirect } from "next/navigation";

export default async function PrductReview({
  params,
}: {
  params: Promise<{ productId: string; reviewId: string }>;
}) {
  const { productId, reviewId } = await params;
  if (parseInt(reviewId) > 1000) {
    // notFound()
    redirect("/product");
  }
  return (
    <h1>
      Review {reviewId} and the Product {productId} content
    </h1>
  );
}
