import { useRouter } from "next/router";
import ProductForm from "@/components/ProductForm";

export default function EditProduct({ product }) {
    const router = useRouter();

    async function handleSubmit(data) {
        await fetch(`/api/products/${product._id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
        });

        router.push("/products");
    }

    return (
        <ProductForm
        initialData={product}
        onSubmit={handleSubmit}
        />
    );
}

export async function getServerSideProps(ctx) {
    const { id } = ctx.params;

    const res = await fetch(
        `http://localhost:3000/api/products/${id}`
    );

    const product = await res.json();

    return {
        props: {
        product,
        },
    };
}