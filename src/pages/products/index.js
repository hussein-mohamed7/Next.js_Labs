import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";

export default function Products() {
    const { data: session } = useSession();
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("/api/products")
        .then((res) => res.json())
        .then((data) => setProducts(data));
    }, []);

    const visibleProducts = session
        ? products
        : products.slice(0, 3);

    return (
        <div className="p-4">
        <Link href="/products/create">
            <button className="bg-green-500 text-white p-2 mb-4">
            Create Product
            </button>
        </Link>

        {visibleProducts.map((product) => (
            <ProductCard
            key={product._id}
            product={product}
            />
        ))}
        </div>
    );
}