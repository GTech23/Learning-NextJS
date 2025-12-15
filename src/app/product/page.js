"use client";

export default function Product() {
  return (
    <>
      <h1 className="text-3xl font-bold text-center mt-10">
        Welcome to the Product Page
      </h1>

      <ul className="bg-amber-300 p-6 my-8">
        <li className="bg-amber-100 p-3 my-2 font-medium uppercase text-center">
          Product 1
        </li>
        <li className="bg-amber-100 p-3 my-2 font-medium uppercase text-center">
          Product 2
        </li>
        <li className="bg-amber-100 p-3 my-2 font-medium uppercase text-center">
          Product 3
        </li>
      </ul>
    </>
  );
}
