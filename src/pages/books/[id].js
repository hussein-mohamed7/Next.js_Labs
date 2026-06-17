export default function Book({ book }) {
    if (!book) return <p>Book not found</p>;

    return (
        <div className="p-4">
        <h1 className="text-2xl font-bold">{book.title}</h1>
        <p>{book.authors?.[0]?.name}</p>
        <p>Downloads: {book.download_count}</p>
        </div>
    );
}

export async function getServerSideProps(ctx) {
    const { id } = ctx.params;

    const res = await fetch("https://gutendex.com/books");
    const data = await res.json();

    const book = data.results.find((b) => String(b.id) === String(id));

    return {
        props: { book: book || null },
    };
}