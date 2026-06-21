import { useRouter } from "next/router";
import Link from "next/link";

export default function ProductCard({ product }) {
    const router = useRouter();

    async function handleDelete() {
        await fetch(`/api/products/${product._id}`, {
        method: "DELETE",
        });

        router.replace(router.asPath);
    }

    return (
        <div className="border p-4 rounded mb-3">
        <h2 className="font-bold">{product.title}</h2>
        <p>${product.price}</p>

        <div className="flex gap-2 mt-3">
            <Link href={`/products/${product._id}`}>
            <button className="bg-gray-800 text-white px-3 py-1">
                Edit
            </button>
            </Link>

            <button
            onClick={handleDelete}
            className="bg-red-500 text-white px-3 py-1"
            >
            Delete
            </button>
        </div>
        </div>
    );
}