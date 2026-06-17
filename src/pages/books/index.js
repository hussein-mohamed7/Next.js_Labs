import { useState, useDeferredValue, useTransition } from "react";
import Link from "next/link";

export default function Books({ books }) {
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("");

    const deferredSearch = useDeferredValue(search);
    const [isPending, startTransition] = useTransition();

    const safeBooks = Array.isArray(books) ? books : [];

    const processed = safeBooks
        .filter((b) =>
        b.title.toLowerCase().includes(deferredSearch.toLowerCase())
        )
        .sort((a, b) => {
        if (sort === "price") return a.price - b.price;
        if (sort === "priceDesc") return b.price - a.price;
        if (sort === "rating") return b.rating - a.rating;
        return 0;
        });

    return (
        <div className="p-4">
        <div className="flex gap-3 mb-4">
            <input
            className="border p-2 w-full"
            placeholder="Search..."
            onChange={(e) =>
                startTransition(() => setSearch(e.target.value))
            }
            />

            <select
            className="border p-2"
            onChange={(e) => setSort(e.target.value)}
            >
            <option value="">No sort</option>
            <option value="price">Price ↑</option>
            <option value="priceDesc">Price ↓</option>
            <option value="rating">Rating</option>
            </select>
        </div>

        {isPending && <p>Searching...</p>}

        <div className="grid grid-cols-3 gap-4">
            {processed.map((book) => (
            <div key={book.id} className="border p-3 rounded">
                <h3>{book.title}</h3>
                <p>{book.authors?.[0]?.name}</p>

                <p>💰 ${book.price}</p>
                <p>⭐ {book.rating}</p>

                <Link href={`/books/${book.id}`}>
                <button className="bg-black text-white w-full mt-2 p-2">
                    View Details
                </button>
                </Link>
            </div>
            ))}
        </div>
        </div>
    );
}


export async function getStaticProps() {
    const res = await fetch("https://gutendex.com/books");
    const data = await res.json();

    const books = (data?.results || []).map((b) => ({
        ...b,
        price: Math.floor(Math.random() * 100),
        rating: +(Math.random() * 5).toFixed(1),
    }));

    return {
        props: { books },
        revalidate: 60,
    };
}