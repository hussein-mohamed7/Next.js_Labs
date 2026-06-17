import { useEffect, useState } from "react";

export default function News({ quotes }) {
    const [toast, setToast] = useState("");

    useEffect(() => {
        if (!quotes.length) return;

        const interval = setInterval(() => {
        const random =
            quotes[Math.floor(Math.random() * quotes.length)];

        setToast(random.title);

        setTimeout(() => setToast(""), 3000);
        }, 10000); 

        return () => clearInterval(interval);
    }, [quotes]);

    return (
        <div className="p-4">
        <h1 className="text-xl font-bold">News</h1>

        {toast && (
            <div className="fixed bottom-4 right-4 bg-black text-white p-3 rounded">
            🔔 {toast}
            </div>
        )}

        {quotes.map((q, i) => (
            <p key={i} className="border p-2 my-2">
            {q.title}
            </p>
        ))}
        </div>
    );
}

export async function getServerSideProps() {
    const res = await fetch("https://gutendex.com/books");
    const data = await res.json();

    return {
        props: {
        quotes: data?.results?.slice(0, 10) || [],
        },
    };
}