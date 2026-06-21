import { useRouter } from "next/router";
import { useState } from "react";

export default function CreateProduct() {
    const router = useRouter();

    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        await fetch("/api/products", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, price }),
        });

        router.push("/products");
    }

    return (
        <div className="p-4">
        <h1 className="text-xl mb-4">Create Product</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
            className="border p-2"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            />

            <input
            className="border p-2"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            />

            <button className="bg-green-500 text-white p-2">
            Create
            </button>
        </form>
        </div>
    );
}