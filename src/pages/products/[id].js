import { useRouter } from "next/router";
import { useState } from "react";

export default function EditProduct({ product }) {
    const router = useRouter();

    const [title, setTitle] = useState(product.title);
    const [price, setPrice] = useState(product.price);

    async function handleUpdate(e) {
        e.preventDefault();

        await fetch(`/api/products/${product._id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, price }),
        });

        router.push("/products");
    }

    return (
        <div className="p-4">
        <h1>Edit Product</h1>

        <form onSubmit={handleUpdate} className="flex flex-col gap-3">
            <input
            className="border p-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            />

            <input
            className="border p-2"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            />

            <button className="bg-blue-500 text-white p-2">
            Update
            </button>
        </form>
        </div>
    );
    }

    export async function getServerSideProps(ctx) {
    const res = await fetch(
        `http://localhost:3000/api/products/${ctx.params.id}`
    );

    const product = await res.json();

    return {
        props: { product },
    };
}