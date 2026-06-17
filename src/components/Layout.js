import { useRouter } from "next/router";
import Navbar from "./Navbar";

export default function Layout({ children }) {
    const router = useRouter();

    const hideNavbar = router.pathname === "/_error";

    return (
        <>
        {!hideNavbar && <Navbar />}
        <main className="p-4">{children}</main>
        </>
    );
}