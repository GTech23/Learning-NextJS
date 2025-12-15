export default async function ProductDetail({ params }) {
  const productId = (await params).productId;
  return (
    <>
      <h1 className="text-3xl font-bold text-center mt-10">
        Welcome to the Product Detail Page
      </h1>

      <p className="text-center">Product ID: {productId}</p>
    </>
  );
}
