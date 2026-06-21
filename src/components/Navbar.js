import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="bg-black text-white p-4 flex gap-4">
        <Link href="/">Home</Link>
        <Link href="/books">Books</Link>
        <Link href="/news">News</Link>
        <Link href="/products">Products</Link>
        </nav>
    );
}