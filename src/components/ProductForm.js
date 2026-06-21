import { useState } from "react";

export default function ProductForm({
    initialData,
    onSubmit,
    }) {
    const [title, setTitle] = useState(initialData?.title || "");
    const [price, setPrice] = useState(initialData?.price || "");

    return (
        <form
        onSubmit={(e) => {
            e.preventDefault();
            onSubmit({ title, price });
        }}
        >
        <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="title"
        />

        <input
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="price"
        />

        <button>
            {initialData ? "Update" : "Create"}
        </button>
        </form>
    );
}